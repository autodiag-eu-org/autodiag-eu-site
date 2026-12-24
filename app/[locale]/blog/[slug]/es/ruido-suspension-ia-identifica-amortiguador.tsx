import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleESRuidoSuspension() {
  const faq: FaqItem[] = [
    {
      q: "&iquest;Como saber si es el amortiguador o el silemblock?",
      a: "El amortiguador da un ruido mate, grave, con rebote residual tras el bache. El silemblock da un chasquido seco y corto, sin rebote. El Escaneo Sonoro separa estas dos firmas gracias al análisis de la envolvente temporal sobre 138 características.",
    },
    {
      q: "&iquest;Es fiable la prueba manual de rebote?",
      a: "Parcialmente. Detecta los amortiguadores totalmente muertos pero falla en el 50-70&nbsp;% de desgaste, que es sin embargo la causa principal de perdida de agarre en carretera mojada. El análisis sonoro rodando es notablemente mas sensible.",
    },
    {
      q: "&iquest;Pueden unos amortiguadores gastados provocar desgaste del neumático?",
      a: "Si, y es incluso la primera etapa del efecto cascada. Un amortiguador fatigado deja rebotar la rueda, el neumático se desgasta en sierra (cupping), y la adherencia se desploma. El mismo neumático gastado acaba desalineando la geometría, que arruina la cremallera.",
    },
    {
      q: "&iquest;Cuando hay que sustituir los amortiguadores por pares?",
      a: "Siempre por eje. Cambiar un solo lado crea un desequilibrio de amortiguación que inclina el vehículo al frenar. El presupuesto real de un amortiguador pasa así de 180 euros unitario a 350-450 euros por eje.",
    },
    {
      q: "&iquest;Cuantos kilómetros dura un amortiguador moderno?",
      a: "Entre 80&nbsp;000 y 150&nbsp;000 km según el tipo de carretera y el peso del vehículo. Un familiar cargado desgasta sus amortiguadores traseros mucho más rápido que una berlina en solitario. Un escaneo anual basta para detectar el inicio de fatiga.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="es"
        title="Ruido de suspensión: como la IA identifica el amortiguador fatigado"
        date="2026-04-12"
        author="AutoDiag EU"
        readingTime={10}
        category="Diagnostico"
      >
        <p>
          El amortiguador es uno de los elementos mas engañosos de su
          coche. Se desgasta tan progresivamente que no se siente nada.
          Un día conduce un coche que se pega a la carretera como un
          carril, un año después una pieza que rebota como un colchón
          &mdash; y juraria que nada ha cambiado. El Escaneo Sonoro, en
          cambio, ve la inflexión desde el primer escaneo comparado al
          anterior.
        </p>

        <h2>Por que el oído no basta</h2>
        <p>
          Un amortiguador sano aplasta un bache en un solo movimiento.
          Un amortiguador al 60&nbsp;% de desgaste deja pasar un rebote
          residual de unos pocos milímetros de amplitud &mdash;
          imperceptible al oído, pero que se traduce en una perdida de
          apoyo medible en carretera mojada. El análisis espectral del
          audio de habitáculo captura este rebote residual como una
          firma característica alrededor de 8-15 Hz combinada con un
          transitorio a 200-400 Hz (el tope que rebota en su
          alojamiento).
        </p>

        <h2>Las tres familias de ruido de suspensión</h2>
        <p>
          Primera familia: el chasquido seco en bache. Silemblock
          fatigado, bieleta de barra estabilizadora con juego, o
          cazoleta de amortiguador flambeada. Firma: impulso corto, de
          banda ancha, sin cola.
        </p>
        <p>
          Segunda familia: el &laquo;floc&raquo; de rebote. Amortiguador
          que pierde aceite, o válvula interna gastada. Firma: impulso
          seguido de una resonancia de baja frecuencia que dura 150 a
          300 milisegundos. Es exactamente lo que el SVM detecta mejor.
        </p>
        <p>
          Tercera familia: el chirrido en curva. Cazoleta superior de
          amortiguador con rodamiento agarrotado, o muelle que roza su
          espira superior contra su cazoleta. Firma: ruido continuo
          modulado por el ángulo de giro.
        </p>

        <h2>Protocolo de escaneo rodando</h2>
        <p>
          Para un diagnóstico fiable, busque una carretera con algunas
          juntas de calzada o badenes, ruede entre 30 y 60 km/h, y
          grabe treinta segundos. La IA analiza cada ventana audio
          independientemente, lo que le permite localizar los ruidos
          respecto a los impactos. Un chasquido que llega
          sistemáticamente tras un bache es sospechoso.
        </p>

        <h2>El efecto cascada neumático-geometría-cremallera</h2>
        <p>
          Esta es la secuencia que veo mas a menudo en taller. Un
          amortiguador fatigado desde hace dieciocho meses. El conductor
          no se da cuenta. Los neumáticos empiezan a marcar un cupping
          irregular. Al cabo de un año mas, uno de los neumáticos
          delanteros hay que cambiarlo cuando le quedan 20&nbsp;000 km
          menos de lo previsto &mdash; primer sobrecoste: 180 euros. La
          geometría esta entonces falseada por el ángulo de caída
          dinámico modificado por el rebote. La cremallera toma juego
          en seis meses: 800 euros suplementarios. Total final:
          1&nbsp;380 euros en vez de los 350 euros de amortiguadores de
          origen. El Escaneo Sonoro corta esta cascada en la raíz al
          detectar el inicio del desgaste.
        </p>

        <h2>SVM 7 clases y 75,05&nbsp;%: que significa concretamente</h2>
        <p>
          Nuestro modelo de habitáculo separa siete categorías: freno,
          suspensión, rodamiento, dirección, climatizacion, neumático y
          silencio de referencia. En un conjunto de prueba
          independiente, alcanza el 75,05&nbsp;% de precisión. Es menos
          que el 91,3&nbsp;% del escaneo motor, y no es casualidad: los
          ruidos de habitáculo son mas variados, mas breves, mas
          mezclados con el tráfico exterior. Pero 75&nbsp;% sigue
          estando muy por encima del oído humano en condiciones reales,
          sobre todo cuando el conductor se ha habituado a los sonidos
          de su propio vehículo.
        </p>

        <h2>Cuando el escaneo salva de verdad</h2>
        <p>
          El caso más frecuente: un conductor que escanea su coche dos
          semanas antes de la ITV y descubre una puntuación
          &laquo;suspensión&raquo; al 62&nbsp;%. Manda revisar, el
          amortiguador delantero izquierdo pierde. Reparación 350
          euros, ITV pasada sin problema. Si hubiera llegado el día de
          la ITV, rechazo inmediato, mas una segunda visita a pagar,
          mas el riesgo de que el neumático también haya que
          cambiarlo.
        </p>

        <h2>Para ir mas lejos</h2>
        <p>
          Continue la lectura con el artículo sobre el{" "}
          <Link href="/es/blog/usure-invisible-composant-fatigue-endommage-autre">
            desgaste invisible y el efecto cascada
          </Link>
          {" "}y el{" "}
          <Link href="/es/blog/bruit-roulement-roue-detecter-usure-avant-ct">
            rodamiento de rueda antes de la ITV
          </Link>
          . Para los códigos OBD2 que pueden aparecer en paralelo a
          una suspensión muerta, vea nuestra página{" "}
          <Link href="/es/codes/p0325">P0325</Link>
          {" "}: un sensor de picado puede ser perturbado por vibraciones
          de suspensión demasiado fuertes.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
