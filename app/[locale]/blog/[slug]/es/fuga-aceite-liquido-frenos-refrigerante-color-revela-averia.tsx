import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleESFugaColorRevela() {
  const faq: FaqItem[] = [
    {
      q: "&iquest;Por que los liquidos del coche tienen colores diferentes?",
      a: "Cada liquido tiene función específica y química adaptada, lo que da coloraciones naturales o añadidas. El aceite motor se pone marrón por oxidación, el refrigerante se colorea a propósito para ser identificable y detectar fugas, el liquido de frenos es casi transparente para mantenerse químicamente neutro. Son índices valiosos para el diagnóstico.",
    },
    {
      q: "&iquest;Una fuga rojo cereza siempre es de transmisión automática?",
      a: "Casi siempre. La transmisión automática usa ATF (Automatic Transmission Fluid) rojo cereza cuando es nuevo. La dirección asistida a veces comparte ese color pero mas ámbar. La posición bajo el vehículo decide: caja&nbsp;= centro, dirección&nbsp;= cerca de la cremallera.",
    },
    {
      q: "Mi refrigerante se vuelve marrón, &iquest;es grave?",
      a: "Si. Un refrigerante que tira a marrón esta contaminado por depositos de óxido interno (radiador, bloque motor) o mezclado con aceite si una junta de culata empieza a ceder. En todo caso es una alerta: purgar rápido e inspección profunda.",
    },
    {
      q: "&iquest;El liquido de frenos transparente puede estar igualmente mal?",
      a: "Si, totalmente. El liquido de frenos nuevo es transparente a amarillo paja, pero absorbe humedad con el tiempo y se oscurece progresivamente. Un liquido marrón oscuro ha perdido sus propiedades y debe cambiarse, aunque no haya fuga visible.",
    },
    {
      q: "&iquest;El limpiaparabrisas azul puede confundirse con otro liquido?",
      a: "Raramente. El azul franco del limpiaparabrisas es muy distintivo. Algunos anticongelantes son también azules pero mas oscuros y densos. En caso de duda, la posición de la mancha decide: una fuga de limpiaparabrisas esta cerca del deposito delantero o bajo el maletero (modelos con surtidores traseros).",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="es"
        title="Fuga de aceite, liquido de frenos o refrigerante: el color revela la avería"
        date="2026-04-13"
        author="AutoDiag EU"
        readingTime={10}
        category="Diagnostico visual"
      >
        <p>
          Cada liquido en tu coche tiene su historia química. Esas
          historias se leen en el color, la textura y el olor. Un buen
          mecánico identifica una fuga en tres segundos solo con mirar
          la mancha. La Visión IA de AutoDiag&nbsp;EU ha aprendido el
          mismo lenguaje, estudiando miles de imagenes anotadas. En
          este artículo te muestro el catálogo completo, por que cada
          liquido tiene ese color y lo que una fuga te dice realmente
          sobre la salud de tu vehículo.
        </p>

        <h2>El aceite motor: la memoria del tiempo</h2>
        <p>
          Recién sacado del bidon, el aceite motor es dorado, casi ámbar,
          con transparencia marcada. Tras mil kilómetros en el motor
          empieza a oscurecer: residuos de combustión, partículas de
          carbono, rastros de desgaste metálico le dan poco a poco ese
          tono marrón-negro característico. Una fuga de aceite es casi
          siempre marrón en el suelo, con viscosidad media: se extiende
          lento y deja una aureola grasa. Posición casi siempre bajo el
          bloque motor o cárter. Coste típico: junta del cárter 80 a
          180&nbsp;EUR, retenedor de cigueenal lado distribución 250 a
          450&nbsp;EUR, junta de tapa de balancines 120 a 220&nbsp;EUR.
        </p>

        <h2>El refrigerante: el camaleón coloreado</h2>
        <p>
          Las formulaciones varian según constructor y edad. Los viejos
          IAT son verdes flúor, aun usados en viejos Peugeot o Citroen.
          Los OAT son naranja o rosa: G12+ rosa de Volkswagen, Dex-Cool
          naranja de General Motors. Los HOAT mezclan ambos: amarillo o
          turquesa. Cada color senala una química diferente, y mezclar
          dos familias causa gelificacion que destruye el circuito. La
          Visión IA reconoce el color, identifica el grupo y te avisa si
          hay incoherencia con tu modelo. La fluidez es baja (casi como
          agua), el olor ligeramente dulce. Posición típica: delante del
          motor o bajo el radiador.
        </p>

        <h2>El liquido de frenos: el transparente mortal</h2>
        <p>
          Una fuga de liquido de frenos es la única que ordena parada
          inmediata del vehículo. Nuevo, es transparente a amarillo
          paja, muy fluido, olor algo químico. Usado, se oscurece hacia
          marrón porque absorbe humedad (es higroscópico, es su
          función). Una fuga esta cerca de una rueda (bombín o pinza),
          bajo el cilindro maestro en el vano motor, o a lo largo de una
          canalización. El riesgo: perdida de presión del circuito y
          perdida progresiva de frenado. Coste: de 40&nbsp;EUR por una
          simple purga a 300&nbsp;EUR por una pinza entera. La Visión IA
          detecta el tono casi transparente y lo clasifica como alerta
          crítica automáticamente. Si identifica liquido de frenos, la
          recomendación es siempre: no rodar, remolque.
        </p>

        <h2>La transmisión automática: el rojo que se vuelve marrón</h2>
        <p>
          El ATF es rojo cereza cuando es nuevo, especialmente para ser
          reconocible. Contaminado, usado o sobrecalentado, se oscurece
          hacia un marrón rojizo poco apetecible. El olor se vuelve
          quemado &mdash; señal clara de que tu convertidor de par ha
          sobrecalentado. Una fuga de ATF es rara pero severa: caja que
          pátina, cambios lentos, tirones. Coste: junta de caja 300 a
          600&nbsp;EUR, cambio de aceite 150 a 250&nbsp;EUR, caja
          completa 2500 a 4500&nbsp;EUR. Ver también como el{" "}
          
            diagnóstico autónomo se compara al taller
          
          .
        </p>

        <h2>La dirección asistida: el rojo ámbar discreto</h2>
        <p>
          Algunos vehículos (BMW, Mercedes, Renault antiguos) usan
          dirección asistida hidráulica con fluido rojo ámbar. Mas claro
          que el ATF, mas denso que el liquido de frenos. Una fuga esta
          bajo la cremallera o cerca de la bomba. Notas la fuga en el
          volante: dirección pesada, chirrido al girar a tope. Coste:
          120 a 280&nbsp;EUR por una junta, 400 a 900&nbsp;EUR por una
          cremallera. La Visión IA lo distingue del ATF por la posición:
          cremallera para dirección, centro para caja.
        </p>

        <h2>Los otros: limpiaparabrisas, GLP, AdBlue</h2>
        <p>
          El limpiaparabrisas es azul claro o rosa según temporada, muy
          fluido, olor cítrico o alcohólico. Inofensivo salvo para tu
          bolsillo si el deposito golpea algo. El AdBlue, en diesel
          Euro 6, es transparente pero deja rastros blancos al secar
          (es urea). Una fuga de AdBlue provoca el{" "}
          <Link href="/es/codes/p0300">
            código P0300 y a veces un P0420
          </Link>{" "}
          cuando el catalizador SCR pierde eficiencia. El GLP fuga en
          fase gaseosa y no es visible en el suelo &mdash; la Visión IA
          no lo detecta, hace falta un detector olfativo o un control
          en taller.
        </p>

        <h2>El protocolo de la duda</h2>
        <p>
          Cuando dudas entre dos liquidos, la Visión IA usa un árbol de
          decisión. Primera pregunta: &iquest;color dominante?
          Marrón-negro&nbsp;= aceite casi seguro. Rojo&nbsp;= ATF o
          dirección. Verde/naranja/rosa&nbsp;= refrigerante casi seguro.
          Transparente&nbsp;= frenos o limpiaparabrisas. Segunda
          pregunta: &iquest;donde esta la mancha bajo el vehículo?
          Centro&nbsp;= caja o dirección. Bloque&nbsp;= motor.
          Rueda&nbsp;= frenos. Delante abajo&nbsp;= radiador. Tercera
          pregunta: &iquest;cuanto lleva parado? Ese dato calcula el
          caudal. Las tres respuestas convergen en un diagnóstico con
          índice de confianza. Por encima del 85&nbsp;% la IA afirma.
          Entre 60 y 85&nbsp;% propone dos hipótesis y pide precisar
          (olor, textura). Por debajo del 60&nbsp;% te orienta
          directamente al taller. Para completar, lee también{" "}
          <Link href="/es/blog/vision-ia-detectar-fugas-bajo-coche-movil">
            deteccion de fugas bajo el coche
          </Link>
          .
        </p>
      </ArticleLayoutV2>
    </>
  );
}
