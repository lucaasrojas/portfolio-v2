import Image from 'next/image';
import { LocationBadge } from '../location-badge/location-badge';
import { siteConfig } from '@/data/portfolio';
import { RotatingBadge } from '../rotating-badge/rotating-badge';
export function HeroPhoto() {
  return (
    <div className="flex justify-center md:justify-end">
      <div className="relative">
        {/* Rotating badge */}
        <RotatingBadge />

        {/* Photo in arch shape */}
        <div
          className="relative w-64 h-80 md:w-72 md:h-88   border-4 border-[var(--accent)] bg-[var(--bg-surface)]"
          style={{ borderRadius: '999px 999px 0 0' }}
        >
          {/* Placeholder */}
          {/* <div className="w-full h-full bg-[var(--bg-surface)] flex items-center justify-center">
                    <div className="text-center text-[var(--text-muted)]">
                      <div className="text-5xl mb-2">👤</div>
                      <p className="font-mono text-xs">profile_pic.jpg</p>
                      <p className="font-mono text-xs opacity-60">public/assets/</p>
                    </div>
                  </div> */}
          {/* Swap placeholder with real image: */}
          <div className="w-full h-[24rem] bottom-[2px] absolute">
            <Image
              src="/assets/profile_pic.png"
              alt="Lucas Rojas"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>

        <LocationBadge location={siteConfig.location} />
      </div>
    </div>
  );
}
