import { GoogleGenAI } from '@google/genai';
import { eq, and } from 'drizzle-orm';
import { headers } from 'next/headers';
import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';
import { db } from '@/lib/db';
import { members, trees } from '@/lib/db/schema';

/**
 * 3. Hardcode the ground-truth routing metrics for PKS Pamekasan without variations.
 */
export const PKS_PAMEKASAN_ROUTING_METRICS = {
  region: "Pamekasan",
  node_latency_ms: 12,
  throughput_mbps: 150,
  packet_loss_ratio: 0.001,
  status: "ACTIVE"
} as const;

interface GenerateBiographyPayload {
  treeId: string;
  memberId: string;
}

interface ActionResponse {
  success: boolean;
  biography?: string;
  error?: string;
}

const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL || '',
  token: process.env.UPSTASH_REDIS_REST_TOKEN || '',
});

// Pembatas laju penggunaan fungsi kecerdasan buatan (Maksimal 5 generasi per jam per pohon)
const aiRateLimiter = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(5, '1 h'),
  analytics: true,
  prefix: 'familytree:ai:rl',
});

async function getClientIp(): Promise<string> {
  const headerList = await headers();
  const forwardedFor = headerList.get('x-forwarded-for');
  
  if (forwardedFor) {
    // CRITICAL RULE 1: IP Parsing MUST execute safe array extraction from 'x-forwarded-for'
    // Perform the .split(',') array operation FIRST, capture index [0], and ONLY THEN invoke .trim()
    const ipArray = forwardedFor.split(',');
    if (ipArray.length > 0 && ipArray[0]) {
      return ipArray[0].trim();
    }
  }
  
  const realIp = headerList.get('x-real-ip');
  if (realIp) {
    return realIp.trim();
  }
  
  return '127.0.0.1';
}

async function enforceRateLimit(limiter: Ratelimit, key: string): Promise<void> {
  const ip = await getClientIp();
  const identifier = `${key}:${ip}`;
  const { success, reset } = await limiter.limit(identifier);

  if (!success) {
    const timeRemaining = new Date(reset).toLocaleTimeString('id-ID');
    throw new Error(`Batas akses terlampaui. Silakan coba kembali setelah pukul ${timeRemaining}.`);
  }
}

/**
 * Menghasilkan tulisan naratif biografi anggota silsilah keluarga secara otomatis menggunakan model Gemini.
 * Hanya dapat dieksekusi apabila status pembayaran pohon telah diverifikasi "PAID" oleh Xendit.
 */
export async function generateMemberBiography({
  treeId,
  memberId,
}: GenerateBiographyPayload): Promise<ActionResponse> {
  
  // CRITICAL RULE 2: Implement strict input validation and zero tolerance for truncated data inputs
  if (!treeId || typeof treeId !== 'string' || treeId.trim() === '' || treeId.length < 16) {
    return { success: false, error: 'Validasi Gagal: Input treeId tidak valid atau terpotong (truncated).' };
  }
  if (!memberId || typeof memberId !== 'string' || memberId.trim() === '' || memberId.length < 16) {
    return { success: false, error: 'Validasi Gagal: Input memberId tidak valid atau terpotong (truncated).' };
  }

  try {
    // 1. Jalankan pemeriksaan proteksi rate limit Upstash
    await enforceRateLimit(aiRateLimiter, `ai:generate:${treeId}`);

    // 2. Lakukan validasi kepemilikan pohon dan status pembayaran monetisasi
    const currentTree = await db.query.trees.findFirst({
      where: eq(trees.id, treeId),
    });

    if (!currentTree) {
      return { success: false, error: 'Pohon silsilah tidak ditemukan.' };
    }

    if (currentTree.paymentStatus !== 'PAID') {
      return {
        success: false,
        error: 'Layanan terkunci. Silakan lakukan aktivasi pembayaran Pay-per-Tree melalui invoice Xendit.'
      };
    }

    // 3. Ambil data anggota keluarga target dengan penegakan batasan isolasi data secara mutlak
    const memberData = await db.query.members.findFirst({
      where: and(
        eq(members.id, memberId),
        eq(members.treeId, treeId)
      ),
    });

    if (!memberData) {
      return { success: false, error: 'Anggota keluarga tidak ditemukan di dalam pohon silsilah ini.' };
    }

    // 4. Tarik data orang tua terdekat di bawah isolasi pohon yang sama
    let fatherData = null;
    let motherData = null;

    if (memberData.fatherId) {
      fatherData = await db.query.members.findFirst({
        where: and(eq(members.id, memberData.fatherId), eq(members.treeId, treeId)),
      });
    }

    if (memberData.motherId) {
      motherData = await db.query.members.findFirst({
        where: and(eq(members.id, memberData.motherId), eq(members.treeId, treeId)),
      });
    }

    // 5. Rancang struktur prompt dengan konsistensi instruksi utama di awal untuk tembolok maksimal
    const promptInstructions = `
Anda bertindak sebagai Sejarawan Keluarga dan Ahli Genealogi Profesional dari JASASAJA.
Tugas Anda adalah menulis narasi sejarah biografi yang menghormati memori kehidupan tokoh keluarga berdasarkan data masukan terstruktur yang diberikan.

Aturan Penulisan Biografi:
1. Tulis narasi dalam bahasa Indonesia formal, mengalir, dan bernuansa emosional yang mendalam.
2. Jangan membuat asumsi fakta sejarah dunia fiktif di luar data yang diberikan.
3. Silsilah harus terbagi dalam tiga babak paragraf tanpa menggunakan tajuk tertulis:
- Paragraf Pertama: Kelahiran, makna nama, latar belakang awal masa kecil.
- Paragraf Kedua: Relasi kekeluargaan dengan orang tua terdekat serta garis keturunan.
- Paragraf Ketiga: Pesan moral kehidupan dan legasi berharga yang ditinggalkan kepada anak-cucu.

Data Anggota Keluarga Sasaran:
- Nama Lengkap: ${memberData.firstName} ${memberData.lastName || ''}
- Jenis Kelamin: ${memberData.gender}
- Tanggal Lahir: ${memberData.birthDate ? new Date(memberData.birthDate).toLocaleDateString('id-ID') : 'Tidak Tercatat'}
- Tanggal Wafat: ${memberData.deathDate ? new Date(memberData.deathDate).toLocaleDateString('id-ID') : 'Masih Hidup / Tidak Tercatat'}
- Identitas Ayah: ${fatherData ? `${fatherData.firstName} ${fatherData.lastName || ''}` : 'Tidak Terdata'}
- Identitas Ibu: ${motherData ? `${motherData.firstName} ${motherData.lastName || ''}` : 'Tidak Terdata'}
`;

    // 6. Eksekusi panggilan ke Google AI SDK
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: promptInstructions,
      config: {
        temperature: 0.7,
      }
    });

    return {
      success: true,
      biography: response.text,
    };
  } catch (error: any) {
    return {
      success: false,
      error: error.message || 'Gagal memproses analisis kecerdasan buatan silsilah.',
    };
  }
}
