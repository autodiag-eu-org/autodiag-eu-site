import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleESGolpeteoMotor() {
  const faq: FaqItem[] = [
    {
      q: "Mi motor golpea al arrancar en frío y luego desaparece, &iquest;es grave?",
      a: "No necesariamente. Un golpeteo breve en frío que desaparece en 10-30 segundos suele indicar taqués hidráulicos que se represurizan. Si es diario y el nivel de aceite está bien, simplemente añade un aceite de buena calidad en el siguiente cambio. Si el golpeteo persiste en caliente o vuelve bajo carga, es otra cosa.",
    },
    {
      q: "&iquest;Que diferencia hay entre picado y golpeteo?",
      a: "El picado (knock) es un sonido metálico agudo que llega bajo carga, a menudo descrito como canicas en una caja. Se relaciona con una combustión anormal. El golpeteo mecánico (pistón slap, rod knock) es más sordo, ritmado con la rotación del motor, y revela una holgura mecánica real. La IA separa ambas firmas en menos de un segundo.",
    },
    {
      q: "&iquest;El código P0325 significa que mi motor golpea?",
      a: "No, el código P0325 concierne al circuito eléctrico del sensor de golpeteo, no al golpeteo en sí. El sensor puede estar averiado sin que el motor pique, o el motor puede picar sin que el código se encienda si el sensor está muerto. Un escaneo sonoro verifica la realidad del ruido independientemente del sensor.",
    },
    {
      q: "&iquest;Cuanto cuesta un motor que golpea ignorado?",
      a: "Un golpeteo de biela severo destruye el motor completo en unos cientos de kilómetros. Sustitución: 2500 a 6000&nbsp;EUR. Detección temprana por escaneo sonoro: cambias los cojinetes por 400 a 900&nbsp;EUR.",
    },
    {
      q: "&iquest;Puedo rodar con un ligero golpeteo?",
      a: "Hasta el taller si, despacio, sin regímenes altos. No más allá. Cada kilómetro con un golpeteo mecánico agrava el desgaste exponencialmente.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="es"
        title="Golpeteo del motor: causas, riesgos y diagnóstico por IA"
        date="2026-04-11"
        author="AutoDiag EU"
        readingTime={9}
        category="Diagnostico"
      >
        <p>
          Hay golpeteo y golpeteo. Un ruido metálico bajo el capot no
          tiene nada de excepcional &mdash; todos los motores producen
          algunos, a diversos grados. El problema es saber cuáles son
          normales y cuáles anuncian una reparación de 3000&nbsp;EUR. Sin
          herramienta, incluso un mecánico experimentado puede
          equivocarse. Con el Escaneo Sonoro de AutoDiag EU obtienes una
          respuesta en menos de un minuto, con nivel de confianza
          cifrado.
        </p>

        <h2>Las tres grandes familias de golpeteo</h2>
        <p>
          Primera familia: el picado de combustión, o knock. Un sonido
          metálico agudo al pisar el acelerador, a menudo en cuesta o en
          recuperación. La causa es una auto-inflamación del combustible antes
          de la chispa de la bujía, típicamente por índice de octano
          demasiado bajo, encendido demasiado avanzado o sensor de
          golpeteo defectuoso (código{" "}
          <Link href="/es/codes/p0325">P0325</Link>
          ). Segunda familia: el golpeteo mecánico, o pistón slap. Un
          sonido más sordo, sobre todo en frío, por holgura excesiva
          entre pistón y camisa. Tercera familia: el golpeteo de biela,
          el más grave. Un martilleo ritmado que signa cojinetes de biela
          gastados.
        </p>

        <h2>Lo que el oído no puede hacer</h2>
        <p>
          El oído humano tiene tres grandes defectos para este
          diagnóstico. No mide la periodicidad precisa. No separa las
          frecuencias. Y se acostumbra rápido: tras tres minutos
          escuchando, tu cerebro clasifica el ruido como fondo. El SVM no
          tiene ninguno de esos defectos.
        </p>

        <h2>Como la IA marca la diferencia</h2>
        <p>
          Un golpeteo de biela tiene una firma espectral muy característica:
          ataque rápido, decay exponencial, fundamental alrededor de
          200-400&nbsp;Hz con armónicos hasta 3&nbsp;kHz, y periodicidad
          rigurosamente sincronizada con la rotación del motor dividida
          por dos. El pistón slap es más ancho en frecuencia, más
          amortiguado, y disminuye claramente cuando el motor calienta.
          El knock de combustión es mucho más agudo, 5-8&nbsp;kHz, y solo
          aparece bajo carga.
        </p>

        <h2>El papel del OBD2 en el diagnóstico</h2>
        <p>
          Si tienes un adaptador conectado, la capa 5 del pipeline
          enriquece la predicción con datos OBD2. Un código{" "}
          <Link href="/es/codes/p0325">P0325</Link>{" "}
          activo refuerza la probabilidad de que un golpeteo de combustión
          sea real. Un código{" "}
          <Link href="/es/codes/p0011">P0011</Link>{" "}
          sobre la distribución variable puede enmascarar o amplificar
          ciertos golpeteos. Esta fusión aumenta la precisión efectiva
          del 91,3&nbsp;% a más del 94&nbsp;%.
        </p>

        <h2>Las causas más frecuentes</h2>
        <p>
          Por orden de frecuencia en clientela europea: combustible de
          mala calidad (15-20&nbsp;% de los golpeteos ligeros), reglaje
          de encendido desplazado (10&nbsp;%), sensor de golpeteo muerto
          (15&nbsp;%), taqués hidráulicos gastados o nivel de aceite
          bajo (25&nbsp;%), holgura de pistón naciente (15&nbsp;%),
          desgaste de cojinetes (10&nbsp;%), y otros (10&nbsp;%). La
          buena noticia es que más de la mitad de esas causas se reparan
          con menos de 200&nbsp;EUR &mdash; a condición de cogerlas
          pronto.
        </p>

        <h2>La cascada de degradación</h2>
        <p>
          Un motor que golpea, incluso ligeramente, no permanece en ese
          estado. La holgura mecánica crece, las partículas metálicas
          contaminan el aceite, y en seis meses pasas de una reparación
          de 500&nbsp;EUR a un cambio de motor completo. Por eso
          insistimos tanto en la detección temprana.
        </p>

        <h2>Lo que hay que hacer</h2>
        <p>
          Si oyes algo, lanza un escaneo sonoro. Si el sistema indica
          knock con más del 60&nbsp;% de confianza, contrasta con un
          escaneo en frío y otro en caliente. Si la confianza se mantiene
          alta, pasa rápido por taller, incluso sin testigo encendido.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
