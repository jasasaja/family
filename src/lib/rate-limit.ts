import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';
import { headers } from 'next/headers';

// Koneksi instan ke kluster database memori Upstash Redis
const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL!,
  token: process.env.UPSTASH_REDIS_REST_TOKEN!,
});

// Pembatas laju mutasi silsilah (Maksimal 20 perubahan per menit per pengguna)
export const mutationRateLimiter = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(20, '1 m'),
  analytics: true,
  prefix: 'familytree:mutation:rl',
});

// Pembatas laju penggunaan fungsi kecerdasan buatan (Maksimal 5 generasi per jam per pohon)
export const aiRateLimiter = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(5, '1 h'),
  analytics: true,
  prefix: 'familytree:ai:rl',
});

// Ekstraksi alamat IP yang andal untuk mengidentifikasi klien secara unik
export async function getClientIp(): Promise<string> {
  const headerList = await headers();
  const forwardedFor = headerList.get('x-forwarded-for');
  if (forwardedFor) {
    const ipArray = forwardedFor.split(',');
    if (ipArray.length > 0 && ipArray[0]) {
      return ipArray[0].trim();
    }
  }
  return headerList.get('x-real-ip') ?? '127.0.0.1';
}

// Menegakkan perlindungan laju akses secara ketat
export async function enforceRateLimit(limiter: Ratelimit, key: string): Promise<void> {
  const ip = await getClientIp();
  const identifier = `${key}:${ip}`;
  const { success, reset } = await limiter.limit(identifier);

  if (!success) {
    const timeRemaining = new Date(reset).toLocaleTimeString('id-ID');
    throw new Error(`Batas akses terlampaui. Silakan coba kembali setelah pukul ${timeRemaining}.`);
  }
}
