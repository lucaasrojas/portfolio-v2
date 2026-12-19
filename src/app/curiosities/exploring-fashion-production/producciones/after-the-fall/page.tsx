import { SectionPageWrapper } from '@/components/ui/section-page-wrapper';
import Image from 'next/image';
const IMAGE_BASE_PATH =
  '/assets/images/curiosities/exploring-fashion-production/producciones/after-the-fall';
export default function ProduccionAfterTheFallPage() {
  return (
    <SectionPageWrapper
      title="After the Fall"
      description="Cuando el cyberpunk y la distopia se encuentran. Trabajo en grupo con mi compañera Fianna @bluchameleon_"
    >
      <h2>Sobrevivir a la distopia cotidiana</h2>
      <p>
        {`La propuesta explora la supervivencia como forma de expresión y la moda como resistencia en un mundo en ruinas. Inspirada en la estética cyberpunk y los imaginarios postapocalípticos, plantea una ciudad en decadencia donde las prendas encontradas, reutilizadas y resignificadas se convierten en herramientas de adaptación y expresión de la identidad. En medio del caos urbano, lo descartado cobra un nuevo valor y el acto de vestirse se transforma en una forma de resistencia`}{' '}
      </p>
      <Image
        src={`${IMAGE_BASE_PATH}/moodboard.png`}
        alt="moodboard - after the fall"
        width={600}
        height={600}
        className="my-8 rounded-lg mx-auto"
        style={{ objectFit: 'contain' }}
      />
      <h2>Paleta y atmosfera</h2>
      La propuesta visual se construye a partir de una paleta en la que
      predomina el negro como color principal, tonos metálicos como complemento
      evocando a estructuras industriales y restos de materiales y colores
      vibrantes como el amarillo y naranja, que junto a los accesorios,
      representan la individualidad en el mundo gris y deteriorado.
      <br /> Se busca construir una atmósfera distópica caracterizada por
      espacios deteriorados, la iluminación priorizará contrastes entre luces y
      sombras conservando la profundidad de los negros y sus texturas
      <h2>Set</h2>
      El diseño del set fue inspirado por los escenarios distopicos del estilo
      Fallout con cyberpunk en el cual una catastrofe cayo sobre la ciudad y lo
      que se ven son los restos de la desesperacion e intento de control de la
      situacion.
      <Image
        src={`${IMAGE_BASE_PATH}/set.png`}
        alt="moodboard - after the fall"
        width={600}
        height={600}
        className="my-8 rounded-lg mx-auto"
        style={{ objectFit: 'contain' }}
      />
      <h2>Fotos Finales</h2>
      <div className={'columns-2 max-w-full mx-auto space-y-4 my-4'}>
        {[
          `${IMAGE_BASE_PATH}/modelo-0.png`,
          `${IMAGE_BASE_PATH}/modelo-1.png`,
          `${IMAGE_BASE_PATH}/modelo-2.png`,
          `${IMAGE_BASE_PATH}/modelo-3.png`,
        ].map((filename) => (
          <div key={filename} className="relative aspect-[3/4]">
            <Image
              key={filename}
              src={filename}
              alt="Imagen de la producción de moda"
              width={300}
              height={400}
              className="w-full h-auto rounded-lg object-cover "
            />
          </div>
        ))}
      </div>
    </SectionPageWrapper>
  );
}
