import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleESMotorHabla() {
  const faq: FaqItem[] = [
    {
      q: "&iquest;Como puede una IA oír lo que mi oído no oye?",
      a: "Un micrófono de smartphone capta frecuencias mucho más amplias que el oído humano. El oído se detiene en torno a 20&nbsp;kHz y pierde sensibilidad desde 15&nbsp;kHz, mientras que un micrófono de móvil moderno se mantiene lineal hasta 22&nbsp;kHz y captura también bajas frecuencias sutiles. Nuestro modelo SVM entrenado sobre 3963 grabaciones analiza esas bandas que tu oído no procesa.",
    },
    {
      q: "&iquest;Cual es la tasa de acierto del Escaneo Sonoro de AutoDiag EU?",
      a: "El modelo SVM alcanza 91.3&nbsp;% de precisión en test, sobre 11&nbsp;clases de averías diferentes. Esta precisión se calcula sobre un conjunto de test independiente. En la práctica, cuando la confianza mostrada supera el 80&nbsp;%, el diagnóstico es fiable.",
    },
    {
      q: "&iquest;Hace falta un dongle OBD2 para usar el Escaneo Sonoro?",
      a: "No, funciona sin dongle. Usa solo el micrófono del móvil. Sin embargo, si tienes un dongle ELM327 conectado, el sistema fusiona los datos OBD2 con el análisis audio para un diagnóstico aun más preciso. Es la capa 5 de nuestra pipeline.",
    },
    {
      q: "&iquest;Que tipos de averías detecta?",
      a: "Once clases de averías: golpeteo motor, tecleo, ruido de rodamiento, fuga de aire, fuga de escape, silbido turbo, ruido de correa, ruido de inyector, fallos de encendido, motor sano y ruido de distribución. Cada clase cubre varios defectos mecánicos reales.",
    },
    {
      q: "&iquest;Reemplaza al diagnóstico OBD2 clásico?",
      a: "No, lo completa. El OBD2 lee los códigos almacenados por la centralita, el Escaneo Sonoro detecta los problemas mecánicos que la centralita no ve: desgaste de rodamiento, tensión de correa, juego de distribución, estado de cojinetes. Juntos cubren el 95&nbsp;% de las averías comunes.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="es"
        title="Tu motor te habla: como la IA traduce sus ruidos en diagnóstico"
        date="2026-04-11"
        author="AutoDiag EU"
        readingTime={9}
        category="Escaneo Sonoro"
      >
        <p>
          Tu motor es hablador. En cada explosión de un cilindro, en
          cada giro de cigueenal, en cada paso de correa, emite
          sonidos. Algunos son normales &mdash; el runrún regular al
          ralenti, el silbido suave del turbo al subir de presión.
          Otros son senales de alerta que tu oído simplemente no sabe
          decodificar. Un picado a 3&nbsp;kHz dos veces por vuelta, una
          resonancia a 80&nbsp;Hz al ralenti, un soplo a 12&nbsp;kHz al
          acelerar: todo eso tu cerebro lo oye, pero lo clasifica como
          &laquo;ruido de motor normal&raquo;. La IA no se deja engañar.
        </p>

        <h2>El motor como instrumento musical</h2>
        <p>
          Un motor de cuatro cilindros a 800&nbsp;rpm produce unas 26
          explosiones por segundo, es decir una frecuencia fundamental
          en torno a 26&nbsp;Hz, con armónicos hasta varios kilohercios.
          Cuando todo va bien, estos armónicos siguen un patrón
          previsible. En cuanto un elemento se deteriora &mdash; un
          rodamiento que empieza a marcar, una correa que pátina, un
          inyector con fuga &mdash; el espectro cambia. Aparecen nuevas
          frecuencias, otras desaparecen, el perfil temporal se modifica.
          Esa firma espectral es la que nuestra IA ha aprendido a
          reconocer.
        </p>

        <h2>3963 grabaciones, 11 clases, una verdad</h2>
        <p>
          Para entrenar el modelo hemos recogido 3963 archivos audio
          etiquetados: air leak, knock, bearing noise, belt noise,
          tick, injector noise, exhaust leak, normal engine y varias
          otras categorías. Cada grabacion fue escuchada por un humano
          para confirmar la etiqueta, luego transformada en 56
          características numéricas: 40 coeficientes MFCC
          (Mel-Frequency Cepstral Coefficients) que describen el
          timbre, mas 5 características espectrales adicionales, mas
          algunas métricas temporales. El clasificador SVM con kernel
          RBF aprende a separar estas 11 clases en ese espacio de 56
          dimensiones.
        </p>

        <h2>&iquest;Por que un SVM y no una red neuronal?</h2>
        <p>
          La pregunta vuelve a menudo: &iquest;por que usar una máquina
          de vectores soporte en lugar de una red neuronal profunda
          como todo el mundo? La respuesta tiene tres puntos. Primero,
          el SVM funciona muy bien sobre conjuntos de datos de tamaño
          medio (algunos miles de ejemplos) donde un CNN necesita
          decenas de miles. Segundo, es mucho más rápido de entrenar y
          de inferir: una predicción tarda 30&nbsp;milisegundos en un
          servidor estandar. Por último, sus decisiones son
          interpretables: se puede remontar a las frecuencias que
          dispararon la clasificación.
        </p>

        <h2>La pipeline en 7 capas</h2>
        <p>
          Una grabacion no pasa directamente al clasificador. Primero
          atraviesa seis etapas de preprocesamiento y fusión. Capa 1:
          verificación de calidad (volumen suficiente, sin saturación,
          duración correcta). Capa 2: reducción de ruido mediante filtro
          de Wiener para retirar el ruido de fondo. Capa 3: extracción
          de las 56 características. Capa 4: clasificación por el SVM.
          Capa 5: fusión con datos OBD2 si hay dongle conectado &mdash;
          un código P0300 de fallos de encendido refuerza una
          predicción &laquo;misfire&raquo;. Capa 6: interpretación por
          Claude API que traduce el resultado bruto en consejo claro.
          Capa 7: visualizacion con código de color.
        </p>

        <h2>Lo que el motor dice realmente</h2>
        <p>
          Cuando lanzas un escaneo, el sistema no hace solo un
          snapshot. Graba varios segundos de motor, a distintos
          regimenes si es posible, y extrae el patrón dominante. Un
          picado que ocurre dos veces por vuelta a 2000&nbsp;rpm pero
          desaparece a 3500&nbsp;rpm no es un defecto de rodamiento
          &mdash; es probablemente un juego de distribución. Un silbido
          continuo que sube con el régimen es un turbo. Un soplo
          ritmado sobre el tiempo de escape es una fuga de colector. El
          SVM aprende estos patrones temporales gracias a los MFCC.
        </p>

        <h2>Escuchar para prevenir</h2>
        <p>
          El interés principal del Escaneo Sonoro no es constatar una
          avería &mdash; un testigo o un ruido evidente bastan. Es
          detectar el desgaste ANTES de que se convierta en rotura. Un
          rodamiento que empieza a marcar se ve desde el 5&nbsp;% de
          desgaste anormal en el espectro, mucho antes de que oigas
          nada. Escaneando tu motor una vez al mes, repites la medida y
          ves la evolución. Si la confianza &laquo;bearing noise&raquo;
          pasa de 15 a 60&nbsp;% en tres meses, esta claro: algo
          empeora. Intervienes a 150&nbsp;EUR de reparación en lugar
          de 2000&nbsp;EUR de rotura motor.
        </p>

        <h2>Para ir mas lejos</h2>
        <p>
          Si quieres entender en detalle que averías detecta el
          sistema, lee nuestro artículo:{" "}
          <Link href="/es/blog/11-averias-motor-detectables-analisis-sonoro">
            11 averías detectables por análisis sonoro
          </Link>
          . Para la parte científica &mdash; frecuencias, filtros,
          matemáticas &mdash; ve{" "}
          <Link href="/es/blog/sonidos-inaudibles-ia-detecta-lo-que-oido-no-puede">
            los sonidos que el oído humano pierde
          </Link>
          . Y si ves un código{" "}
          <Link href="/es/codes/p0300">P0300</Link>, el Escaneo Sonoro
          te dira cual cilindro fatiga realmente &mdash; información
          que OBD2 solo no siempre da.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
