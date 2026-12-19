import Image from 'next/image';
import Marquee from '@/components/ui/Marquee';
import { siteConfig } from '@/data/portfolio';
import { Download } from 'lucide-react';

const marqueeItems = [
  'Frontend Developer',
  'Buenos Aires',
  'Self-taught',
  'Problem Solver',
  'Coffee drinker',
  'AI Enthusiast',
];

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex flex-col pt-16">
      {/* Main content */}
      <div className="flex-1 flex items-center">
        <div className="max-w-5xl mx-auto px-6 w-full py-16">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left: Text */}
            <div className="flex flex-col gap-6">
              {/* Hello pill */}
              {/* TODO: Fill animations on hover */}
              <div className="inline-flex items-center gap-2 border border-[var(--text-primary)] rounded-full px-4 py-1.5 w-fit">
                <span className="text-sm">✳</span>
                <span className="font-mono text-xs font-semibold text-[var(--text-primary)] tracking-wider">
                  HELLO!
                </span>
              </div>

              {/* Heading */}
              <div>
                <p className="font-sans text-[var(--text-muted)] text-base mb-1">
                  Hi, I&apos;m
                </p>
                <h1 className="font-display font-bold text-6xl md:text-7xl leading-[1.05] text-[var(--text-primary)]">
                  Lucas Rojas
                </h1>
              </div>

              {/* Role */}
              <p className="font-display text-xl text-[var(--text-secondary)] font-semibold">
                {siteConfig.role}
              </p>

              {/* Bio */}
              <p className="text-[var(--text-muted)] leading-relaxed text-sm max-w-sm">
                ☕ Solving problems since {siteConfig.since}. Self-taught.
                <p className="text-[var(--text-muted)] leading-relaxed text-sm max-w-sm">
                  📍 {siteConfig.location}
                </p>
                <a
                  href="https://www.linkedin.com/in/lucaasrojas/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                >
                  <p className="text-[var(--text-muted)] leading-relaxed text-sm max-w-sm">
                    📞 click me to talk
                  </p>
                </a>
              </p>

              {/* CTAs */}
              <div className="flex items-center gap-3 flex-wrap">
                <a
                  href={siteConfig.cv}
                  download
                  className="inline-flex items-center gap-2 bg-[var(--text-primary)] text-[var(--bg)] font-mono text-sm px-5 py-2.5 rounded-full hover:bg-[var(--text-secondary)] transition-colors"
                >
                  <Download size={14} />
                  Download CV
                </a>
                <a
                  href="#apps"
                  className="inline-flex items-center gap-2 border border-[var(--border-dark)] text-[var(--text-secondary)] font-mono text-sm px-5 py-2.5 rounded-full hover:border-[var(--text-primary)] hover:text-[var(--text-primary)] transition-colors"
                >
                  Inventions →
                </a>
              </div>
            </div>

            {/* Right: Photo + badge */}
            {/* <HeroPhoto /> */}
          </div>
        </div>
      </div>

      {/* Marquee at the bottom of hero */}
      <Marquee items={marqueeItems} />
    </section>
  );
}
