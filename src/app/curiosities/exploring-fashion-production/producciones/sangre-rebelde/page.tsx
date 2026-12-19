import { SectionPageWrapper } from '@/components/ui/section-page-wrapper';
import Image from 'next/image';
const IMAGE_BASE_PATH =
  '/assets/images/curiosities/exploring-fashion-production/producciones/sangre-rebelde';
export default function ProduccionSangreRebeldePage() {
  return (
    <SectionPageWrapper
      title="Sangre Rebelde"
      description="Una propuesta de moda que explora la identidad y la resistencia en un mundo en ruinas.  Trabajo en grupo con mi compañera Fianna @bluchameleon_"
    >
      <p>
        Inspirada en el espíritu contracultural de los años 70, Sangre Rebelde
        fusiona la libertad bohemia con la rebeldía del rock y el punk, dos
        corrientes que desafiaron las convenciones y encontraron en la estética
        una forma de expresión.
        <br />
        <br />A través de dos hermanos y sus distintas identidades, la
        producción explora el contraste entre lo romántico y lo provocador, lo
        delicado y lo disruptivo. Dos formas de vestir y expresarse que, aunque
        diferentes, comparten una misma esencia: la libertad de ser y la
        rebeldía de no encajar.
      </p>
      <Image
        src={`${IMAGE_BASE_PATH}/moodboard.png`}
        alt="moodboard - sangre rebelde"
        width={600}
        height={600}
        className="my-8 rounded-lg mx-auto"
        style={{ objectFit: 'contain' }}
      />
      <h2>Paleta y atmosfera</h2>
      <div className="columns-2 max-w-full mx-auto space-y-4 my-4">
        <div>
          La identidad cromática combina tonos asociados al universo vintage y
          bohemio con matices más profundos y contundentes, propios de la
          estética punk.
          <br />
          <br />
          Una combinación que equilibra naturalidad, nostalgia, romanticismo y
          rebeldía.
        </div>
        <div>
          <Image
            src={`${IMAGE_BASE_PATH}/paleta.png`}
            alt="paleta - sangre rebelde"
            width={300}
            height={300}
            className="my-8 rounded-lg mx-auto"
            style={{ objectFit: 'contain' }}
          />
        </div>
      </div>
      <h2>Set</h2>
      La idea del set se baso en un escenario atemporal que no demarcara un
      momento historico especifico, queriamos que forme parte pero sin ser
      protagonista y permitiendo el constraste entre el look y el entorno.
      <Image
        src={`${IMAGE_BASE_PATH}/set.png`}
        alt="set - sangre rebelde"
        width={600}
        height={600}
        className="my-8 rounded-lg mx-auto"
        style={{ objectFit: 'contain' }}
      />
      <h2>Fotos Finales</h2>
      <div className={'columns-2 max-w-full mx-auto space-y-4 my-4'}>
        {/* TODO: Convert to a loop of N images */}
        {[
          `${IMAGE_BASE_PATH}/modelo-0.png`,
          `${IMAGE_BASE_PATH}/modelo-1.png`,
          `${IMAGE_BASE_PATH}/modelo-2.png`,
          `${IMAGE_BASE_PATH}/modelo-3.png`,
          `${IMAGE_BASE_PATH}/modelo-4.png`,
          `${IMAGE_BASE_PATH}/modelo-5.png`,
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
