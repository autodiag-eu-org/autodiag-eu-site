import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleESGolpeteoDireccion() {
  const faq: FaqItem[] = [
    {
      q: "&iquest;Un golpeteo de dirección es peligroso?",
      a: "Si, potencialmente. Una rótula que cede en movimiento líbera la rueda de su eje de giro y vuelve incontrolable el vehículo. Es uno de los pocos fallos que pueden provocar un accidente inmediato sin previo aviso.",
    },
    {
      q: "&iquest;Como distinguir junta homocinetica, rótula y cremallera de oído?",
      a: "Junta homocinetica: clic-clic-clic rápido al girar a tope a baja velocidad (aparcamiento). Rótula: &laquo;toc&raquo; seco al pasar un bache o al frenar. Cremalleta: golpeteo mate en el volante en línea recta sobre carretera bacheada. Las tres tienen firmas espectrales bien diferenciadas que la IA aisla con 138 características.",
    },
    {
      q: "&iquest;Puedo conducir unos dias con una rótula que golpea?",
      a: "Hay que evitarlo. Una rótula anunciadora puede durar dos meses o ceder mañana, no hay modo fiable de saberlo. La reparación cuesta 90 a 180 euros, el accidente potencial cuesta infinitamente mas.",
    },
    {
      q: "&iquest;Se puede reparar una cremallera o hay que sustituirla?",
      a: "En la mayoría de modelos europeos modernos es un intercambio estandar. Solo algunos vehículos de colección o industriales conservan cremalleras desmontables. Presupuesto típico: 600 a 1200 euros montada.",
    },
    {
      q: "&iquest;Funciona el Escaneo Sonoro girando el volante parado?",
      a: "Si para detectar juntas homocineticas, menos para rótulas que necesitan carga dinámica. El mejor protocolo es un escaneo mixto: diez segundos parado girando el volante a tope, luego treinta segundos rodando en carretera variada.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="es"
        title="Golpeteo en la dirección: &iquest;rótula, cremallera o junta homocinetica?"
        date="2026-04-12"
        author="AutoDiag EU"
        readingTime={9}
        category="Seguridad"
      >
        <p>
          De todos los ruidos que un coche puede producir, los que vienen
          de la dirección son los que me tomo mas en serio. No porque
          sean los más frecuentes, sino porque anuncian piezas que, al
          ceder, hacen incontrolable el vehículo. Veamos como identificar
          con precisión la fuente gracias al Escaneo Sonoro y a un poco
          de oído guiado.
        </p>

        <h2>La junta homocinetica de transmisión</h2>
        <p>
          Si oye un &laquo;clic-clic-clic&raquo; rápido al girar a tope
          maniobrando en un aparcamiento, es un guardapolvo de palier
          roto. La grasa se ha escapado, el agua y el polvo han entrado,
          las bolas del trípode se desgastan y crean ese ruido de
          carraca. Al principio no molesta: la transmisión aguanta miles
          de kilómetros. Al cabo de un tiempo, las bolas se desintegran y
          la transmisión rompe en seco. Coste de un guardapolvo solo: 80
          euros montado. Coste de una transmisión completa: 450 a 900
          euros según el vehículo.
        </p>

        <h2>La rótula de dirección</h2>
        <p>
          La rótula es la pieza que une la cremallera a la mangueta de la
          rueda. Su juego se manifiesta por un &laquo;toc&raquo; seco y
          corto, generalmente al pasar un empalme de calzada o al soltar
          un bache. Particularidad: el ruido también se siente en el
          volante, como un pequeño tope que pasa. La firma espectral es
          un impulso muy corto, de banda ancha, con un pico hacia
          600-1200 Hz. El SVM de habitáculo la reconoce como clase
          &laquo;dirección&raquo; con confianza tipicamente alta cuando
          la pieza esta realmente gastada.
        </p>

        <h2>La cremallera que toma juego</h2>
        <p>
          Mas sutil, la cremallera desgasta su engranaje interno.
          Síntomas: ligera vibración en el volante a 80-90 km/h en
          carretera bacheada, golpeteo mate al girar de golpe, y a veces
          un pequeño juego perceptible al mover el volante de derecha a
          izquierda con el motor apagado. La cremallera toma su juego
          progresivamente a lo largo de decenas de miles de kilómetros, y
          es exactamente la situación en la que la adaptación auditiva
          del conductor hace mas daño: no se da cuenta hasta que el juego
          se vuelve enorme.
        </p>

        <h2>El efecto cascada del sistema de dirección</h2>
        <p>
          Una junta homocinetica gastada acaba rompiendose: el coche no
          rueda, grúa 150 euros, transmisión 700 euros, mas
          eventualmente un silemblock de caja deformado por el impacto,
          sume 200 euros. Una rótula desgastada fuerza a la cremallera a
          compensar el juego, lo que desgasta más rápido su piñón: seis
          meses de rótula golpeando pueden transformar una reparación
          de 120 euros en factura de 900. Y una cremallera con juego
          fatiga a las rótulas a su vez &mdash; el feedback mecánico gira
          en bucle hasta que todo hay que cambiarlo al mismo tiempo.
        </p>

        <h2>El protocolo de escaneo de dirección</h2>
        <p>
          Para un escaneo eficaz recomiendo una secuencia en tres
          tiempos. Primero tres rotaciones de volante a tope parado, con
          motor en marcha: detecta juntas homocineticas y cazoletas de
          amortiguador. Luego treinta segundos rodando a baja velocidad
          en carretera ligeramente bacheada con dos o tres maniobras de
          aparcamiento: detecta las rótulas. Finalmente treinta segundos
          en línea recta a 90 km/h en carretera variada: detecta la
          cremallera y los rodamientos de columna. Una sola grabacion
          continua basta.
        </p>

        <h2>SVM y escucha objetiva</h2>
        <p>
          El modelo SVM de 7 clases, muestreado a 16 kHz, es capaz de
          separar las tres fuentes en el 75&nbsp;% de los casos. Cuando
          la confianza &laquo;dirección&raquo; sale al 70&nbsp;% o mas,
          hay que actuar. Cuando esta al 30-50&nbsp;%, vigilar en el
          siguiente escaneo. Lo más útil sigue siendo la comparación
          longitudinal: si la confianza sube de un mes a otro, es la
          señal de alarma objetiva que su oído, habituado al ruido, no
          le dara jamás.
        </p>

        <h2>Para ir mas lejos</h2>
        <p>
          Lea también nuestro artículo sobre el{" "}
          <Link href="/es/blog/bruit-suspension-ia-identifie-amortisseur">
            ruido de suspensión
          </Link>{" "}
          (a menudo confundido con la dirección) y sobre el{" "}
          <Link href="/es/blog/bruit-roulement-roue-detecter-usure-avant-ct">
            rodamiento de rueda
          </Link>{" "}
          (que puede imitar una rótula). Para un problema eléctrico de
          dirección asistida, un código{" "}
          <Link href="/es/codes/p0171">P0171</Link>{" "}
          junto con una bomba hidráulica ruidosa puede orientar hacia
          una entrada de aire motor que falsea el ralenti.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
