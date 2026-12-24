import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleESDiagnosticoFuturoBolsillo() {
  const faq: FaqItem[] = [
    {
      q: "&iquest;Puede un móvil sustituir realmente una herramienta de diagnóstico profesional?",
      a: "Para la gran mayoría de averías cotidianas, si. Un móvil moderno tiene un micrófono de calidad, un sensor foto potente, un acelerometro y GPS. Con los algoritmos adecuados en el servidor, se convierte en una herramienta que rivaliza con los escaneres profesionales en las averías mas frecuentes. Para reprogramaciones y codificaciones de centralitas sigue haciendo falta un útil de taller.",
    },
    {
      q: "&iquest;Que sensores del móvil se usan en realidad?",
      a: "El micrófono para el Escaneo Sonoro motor e habitáculo, la cámara para la Visión IA y el OCR matrícula/VIN, el acelerometro para el Drive Test y el análisis de suspensiones, el GPS para el Virtual Dyno y el análisis de embrague, el giroscopio para el comportamiento dinámico. Seis sensores presentes en cualquier smartphone de menos de 5 anos.",
    },
    {
      q: "&iquest;El tratamiento ocurre en el móvil o en el servidor?",
      a: "Híbrido. Preprocesamiento audio, captura y OCR corren en el móvil. La clasificación SVM y el análisis Claude corren en un servidor FastAPI en Europa central. Eso mantiene el móvil ligero y asegura una calidad de modelo homogénea para todos los usuarios.",
    },
    {
      q: "&iquest;Funciona sin conexión?",
      a: "Parcialmente. El checkup visual local y la lectura básica OBD2 funcionan sin red. El Escaneo Sonoro completo y el análisis Claude necesitan conexión para enviar datos al backend. Una versión offline total esta planeada como mejora.",
    },
    {
      q: "&iquest;Cual es la diferencia con una dashcam o un OBD2 sobre el salpicadero?",
      a: "Esas herramientas capturan datos pero no los entienden. Una dashcam graba una imagen, no le dice si la correa visible esta gastada. Un OBD2 sobre el salpicadero muestra cifras pero no le dice si son anormales para su vehículo. La inteligencia viene del par sensor + IA, no del sensor solo.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="es"
        title="El futuro del diagnóstico automóvil ya esta en su bolsillo"
        date="2026-04-14"
        author="AutoDiag EU"
        readingTime={9}
        category="Tecnologia"
      >
        <p>
          Hace diez anos, diagnosticar un coche requeria una maleta pro de
          3000&nbsp;EUR y una formación específica. Hace cinco, un dongle
          ELM327 de 20&nbsp;EUR y una app empezaron a democratizar la
          lectura de códigos. En 2026 estamos viviendo otro salto
          tecnológico: su móvil mismo, sin accesorio, se convierte en
          una herramienta de diagnóstico completa. No porque el hardware
          haya cambiado, sino porque el software ha alcanzado por fin el
          material que duerme en su bolsillo desde hace anos.
        </p>

        <h2>Seis sensores que esperaban un cerebro</h2>
        <p>
          Su smartphone ya llevaba todo lo necesario para interrogar un
          coche. Un micrófono lineal hasta 22&nbsp;kHz capaz de grabar
          frecuencias que su oído ya no procesa. Un sensor foto de alta
          resolución capaz de analizar el color de un fluido o la
          geometría de un neumático. Un acelerometro de tres ejes que
          muestrea a 200&nbsp;Hz y mide los recorridos de suspensión. Un
          GPS que da la velocidad real con precisión submetrica. Un
          giroscopio que captura rotaciones. Y por supuesto procesador y
          conectividad para enviar todo a un servidor de análisis.
        </p>
        <p>
          Esos sensores siempre estuvieron ahí. Lo que faltaba eran
          algoritmos para hacerlos hablar. Un micrófono sin SVM es solo
          un micro. Un sensor foto sin Visión IA es solo una cámara. 2025
          trajo la madurez de modelos ligeros ejecutables localmente y
          en servidor a coste manejable. Eso es lo que explotamos.
        </p>

        <h2>El Escaneo Sonoro: 56 características por segundo</h2>
        <p>
          Cuando graba unos segundos de sonido motor, la pipeline audio
          extrae 40 coeficientes MFCC y 16 features espectrales
          adicionales. Esas 56 cifras describen el timbre del motor con
          una precisión que su oído no puede alcanzar. Un SVM con kernel
          RBF, entrenado sobre 3963 ficheros etiquetados, las clasifica
          entre 11 categorías. Todo en 30 milisegundos en un servidor
          estandar.
        </p>

        <h2>Visión IA: cada foto es un análisis</h2>
        <p>
          Una foto del suelo bajo el coche contiene mas información de
          la que parece. El color del fluido (verde, rosa, naranja, rojo,
          marrón, transparente) identifica el tipo de fuga. El tamaño de
          la mancha da el caudal de perdida. Una foto bajo la llanta,
          por los rayos, mide el espesor del forro de pastilla a pocos
          milímetros. Una foto del bajo detecta corrosión antes de que
          sea estructural. Cada checkup visual dura menos de dos minutos
          y genera un informe consolidado.
        </p>

        <h2>OBD2 se convierte en una capa entre otras</h2>
        <p>
          Con un dongle BLE, el móvil capta los códigos y valores en
          tiempo real. Pero este flujo ya no es el corazón del
          diagnóstico, es una fuente adicional que confirma o desmiente
          lo que el sonido y la visión ya han visto. Este giro
          filosófico es fundamental. Vea{" "}
          <Link href="/es/blog/por-que-escaner-obd2-solo-no-es-suficiente-2026">
            por que un escaner OBD2 solo ya no basta
          </Link>
          .
        </p>

        <h2>Drive Test, Virtual Dyno y más allá</h2>
        <p>
          El mismo smartphone permite análisis que antes requerian
          bancos específicos. Un Virtual Dyno calcula la potencia real a
          partir de aceleración, peso y arrastre aerodinámico, usando
          GPS y acelerometro como referencia. El análisis de
          amortiguadores se hace rodando sobre un badeno a velocidad
          constante: la oscilación medida por el sensor da el
          coeficiente de amortiguamiento zeta. El patinaje del embrague
          se detecta por correlación entre velocidad real GPS y régimen
          OBD2. Todo en la app.
        </p>

        <h2>Lo que cambia en concreto</h2>
        <p>
          Un propietario que oye un ruido sospechoso ya no tiene que ir
          al taller por un diagnóstico de pago. Lanza un escaneo, lee el
          veredicto, decide. Un comprador de ocasión inspecciona un
          coche en 30 minutos. El vendedor difícilmente podra mentir a
          cuatro fuentes de datos independientes. Vea{" "}
          <Link href="/es/codes/p0011">el código P0011</Link> como
          ejemplo.
        </p>

        <h2>Un punto de inflexión, no una moda</h2>
        <p>
          Esto no es otro gadget del App Store. Es un cambio de
          paradigma que probablemente necesitara cinco o diez anos para
          reemplazar las herramientas tradicionales en la cabeza del
          gran publico. Pero para las personas que quieren entender su
          coche hoy, el futuro ya esta disponible. Basta con abrir la
          app y dejar hablar a los sensores que duermen en su bolsillo
          desde hace cinco anos.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
