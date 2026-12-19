import SectionHeader from '@/components/ui/SectionHeader';
import { experience } from '@/data/portfolio';
import { ExperienceCard } from '../ui/experience/expierence-card/expierence-card';

export default function Experience() {
  return (
    <section id="experience" className="py-24">
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeader index="02" title="Experience" />

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 top-2 bottom-2 w-px bg-[var(--border)] hidden md:block" />

          <div className="flex flex-col gap-8">
            {experience.map((job, i) => (
              <ExperienceCard job={job} key={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
