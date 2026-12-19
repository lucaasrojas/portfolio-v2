import { SectionPageWrapper } from '@/components/ui/section-page-wrapper';
import { TopicCard } from '@/components/ui/topic-card';
import Image from 'next/image';
import Link from 'next/link';
const BASE_SLUG = '/curiosities/exploring-fashion-production/producciones';
const SECTIONS = [
  {
    slug: 'produccion-nivelacion',
    title: 'Producción de nivelación',
    description: 'La producción de nivelación',
    href: `${BASE_SLUG}/nivelacion`,
  },
  {
    slug: 'after-the-fall',
    title: 'After the Fall',
    description: 'Cuando el cyberpunk y la distopia se encuentran.',
    href: `${BASE_SLUG}/after-the-fall`,
  },
  {
    slug: 'sangre-rebelde',
    title: 'Sangre Rebelde',
    description:
      'Una propuesta de moda que explora la identidad y la resistencia.',
    href: `${BASE_SLUG}/sangre-rebelde`,
  },
];
export default function ProduccionesPage() {
  return (
    <SectionPageWrapper title="Producciones" description="">
      <div className="flex flex-col gap-4 my-4">
        {SECTIONS.map((section) => (
          <TopicCard slug={section.slug} key={section.slug}>
            <TopicCard.Title>{section.title}</TopicCard.Title>
            <TopicCard.Description>{section.description}</TopicCard.Description>
            <TopicCard.Link href={section.href}>{'Abrir ->'}</TopicCard.Link>
          </TopicCard>
        ))}
      </div>
    </SectionPageWrapper>
  );
}
