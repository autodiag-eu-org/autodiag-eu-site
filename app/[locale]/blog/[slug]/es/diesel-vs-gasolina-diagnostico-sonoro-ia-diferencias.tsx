import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleESDieselVsGasolinaSon() {
  const faq: FaqItem[] = [
    {
      q: "Mi diesel suena mucho al ralenti, &iquest;es normal?",
      a: "Si, hasta cierto punto. Los diesel producen naturalmente un claqueo característico debido a la combustión por compresión, sobre todo en frío. Ese ruido es más marcado en inyección directa common rail moderna. Se vuelve anormal cuando aumenta, cuando toma tono metálico mas agudo o cuando persiste incluso tras chauffe completa.",
    },
    {
      q: "&iquest;La IA diferencia entre ruido normal de diesel y una avería?",
      a: "Si, precisamente por eso incluimos varios cientos de grabaciones diesel en el dataset. El modelo aprende que ese claqueo base es la norma para un diesel sano y no lo clasifica como knock. Solo reacciona a las desviaciones sobre esa norma.",
    },
    {
      q: "&iquest;Un motor gasolina muy silencioso puede esconder una avería?",
      a: "Si, absolutamente. Los motores gasolina modernos son tan silenciosos que los principios de averías mecánicas pasan por debajo del umbral de percepción humana. Un rodamiento que empieza a marcar puede ser inaudible durante meses. El Escaneo Sonoro es particularmente útil en motores gasolina por esa razón: compensa el silencio relativo de la mecánica con un análisis fino de armónicos sutiles.",
    },
    {
      q: "&iquest;Las frecuencias detectadas son diferentes según el carburante?",
      a: "Si. El diesel concentra su energía en bajas frecuencias (50-400&nbsp;Hz) por el alto ratio de compresión y el ruido de combustión. La gasolina se extiende hacia medias y altas (200&nbsp;Hz - 3&nbsp;kHz). El SVM aprende estas firmas distintas y las clasifica correctamente en ambos casos gracias a los 40 coeficientes MFCC que separan eficazmente los dos perfiles.",
    },
    {
      q: "&iquest;Y los híbridos o GLP bicombustible?",
      a: "Los híbridos son caso particular: escanea siempre el motor térmico en marcha, no en modo eléctrico. La bicombustion GLP puede modificar ligeramente la firma por combustión mas limpia y lenta, pero el modelo se mantiene fiable en la mayoría de casos. Recogemos activamente datos adicionales para esas motorizaciones.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="es"
        title="Diesel vs gasolina: por que su diagnóstico sonoro es diferente"
        date="2026-04-11"
        author="AutoDiag EU"
        readingTime={9}
        category="Diagnostico"
      >
        <p>
          Un motor diesel y uno de gasolina no suenan igual, y no es
          una simple cuestión de ambiente. Funcionan con principios de
          combustión fundamentalmente distintos, lo que produce firmas
          acústicas en las antípodas una de la otra. Para un
          diagnóstico sonoro fiable es esencial que el modelo sepa con
          que tipo de motor trata y aplique los criterios correctos.
          Es exactamente lo que el SVM ha aprendido durante su
          entrenamiento.
        </p>

        <h2>Dos principios de combustión, dos firmas</h2>
        <p>
          Un motor gasolina enciende su mezcla con una chispa, en un
          espacio cerrado donde aire y carburante ya estan mezclados.
          La combustión es relativamente progresiva, lo que da un ruido
          mas liso con componente mecánico dominante. Un diesel, al
          contrario, inyecta el carburante en aire muy fuertemente
          comprimido (14:1 a 22:1 contra 8:1 a 11:1 en gasolina). La
          autoignicion del carburante produce un pico de presión
          rápido, casi explosivo, que genera un ruido de combustión
          muy marcado. Eso es lo que da al diesel su carácter
          &laquo;claqueante&raquo; típico.
        </p>

        <h2>Las frecuencias dominantes</h2>
        <p>
          En un escaneo de motor diesel, la energía espectral se
          concentra entre 50 y 400&nbsp;Hz, con armónicos marcados
          hasta 2&nbsp;kHz. Los MFCC reflejan esa concentración en
          bajas frecuencias. En motor gasolina, la energía esta mas
          extendida, con componentes significativas de 200&nbsp;Hz
          hasta 3-4&nbsp;kHz. Esta diferencia de distribución
          espectral es tan marcada que un humano casi puede adivinar
          el tipo de motor al oído. El SVM lo sabe con certeza desde
          los primeros coeficientes MFCC.
        </p>

        <h2>Lo que el diesel esconde</h2>
        <p>
          El ruido de combustión diesel es tan presente que enmascara
          muchas firmas de averías. Un principio de golpeteo de biela
          en diesel es difícil de oír porque se funde con el ruido
          normal del motor. Aquí es donde el Escaneo Sonoro mas aporta:
          separa matemáticamente la firma de la combustión normal de
          la de la avería, incluso cuando comparten parcialmente la
          misma banda de frecuencia. En diesel, las desviaciones mas
          significativas a vigilar son el knock por encima del ruido
          base, los inyectores que toman juego y los rodamientos de
          cigueenal.
        </p>

        <h2>Lo que la gasolina deja oír</h2>
        <p>
          Siendo la gasolina mucho más silenciosa, los principios de
          avería suelen ser audibles antes para un humano &mdash; pero
          también mas confusos. Un silbido leve puede ser un turbo,
          una fuga de admisión, una correa de accesorios o incluso
          una fuga de colector. La IA es particularmente útil en
          estos motores para decidir rápido entre varios candidatos.
          Las clases mas utiles en gasolina son air leak, turbo
          whistle, belt noise y misfire.
        </p>

        <h2>Las averías exclusivas de un tipo de motor</h2>
        <p>
          Ciertas averías son exclusivas de un tipo. El claqueo de
          inyector common rail es específico del diesel y de ciertos
          motores de inyección directa gasolina recientes. La
          detonación (preignition) es casi exclusivamente gasolina. El
          fallo turbo por ensuciamiento FAP es diesel. El fenómeno
          LSPI (low-speed preignition) es específico de ciertos
          motores gasolina turbo de inyección directa. Nuestro modelo
          conoce estas especificidades y adapta los umbrales según el
          contexto declarado por el usuario.
        </p>

        <h2>Los códigos OBD2 que cambian de significado</h2>
        <p>
          Un mismo código no tiene siempre la misma implicación en
          diesel y gasolina. El código{" "}
          <Link href="/es/codes/p0300">P0300</Link> de fallos de
          encendido existe en diesel pero índica mas bien un problema
          de inyección o compresión, no de bujías. El código{" "}
          <Link href="/es/codes/p0420">P0420</Link> de eficiencia de
          catalizador es diferente en diesel (DPF/SCR) y gasolina
          (tres vias). La capa 5 de fusión OBD2 tiene en cuenta esas
          diferencias al enriquecer la predicción audio.
        </p>

        <h2>Precisión comparada</h2>
        <p>
          Sobre el set de test, la precisión media del modelo es del
          91.3&nbsp;%. Detallada por tipo de motor, es de unos
          92&nbsp;% en gasolina y 90&nbsp;% en diesel. La diferencia
          es leve y se explica por la dificultad intrínseca de
          detectar anomalías en un motor ya ruidoso. Compensamos esa
          dificultad recogiendo progresivamente mas datos diesel con
          etiquetas finas. Para ir mas lejos, consulta{" "}
          <Link href="/es/blog/como-funciona-svm-tecnologia-escaneo-sonoro">
            la tecnología detrás del Escaneo Sonoro
          </Link>{" "}
          y nuestro artículo sobre{" "}
          <Link href="/es/blog/golpeteo-motor-causas-diagnostico-ia">
            el golpeteo motor
          </Link>
          . Un código <Link href="/es/codes/p0128">P0128</Link> en un
          diesel también puede sesgar el escaneo vía un ventilador que
          gira anormalmente.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
