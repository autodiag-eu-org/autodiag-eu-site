import Link from "next/link";
import { ArticleLayout } from "../_shared/ArticleLayout";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleESTestigoMotorQueHacer() {
  const faq: FaqItem[] = [
    {
      q: "El testigo del motor está encendido, ¿puedo seguir conduciendo?",
      a: "Si el testigo es naranja fijo, puedes seguir conduciendo con precaución y hacer un diagnóstico pronto. Si parpadea, conduce despacio hasta un taller: suele indicar fallos de encendido que pueden destruir el catalizador en pocos kilómetros. Si es rojo (temperatura, presión de aceite), detente inmediatamente.",
    },
    {
      q: "¿Cuánto cuesta leer un código de avería en un taller en España?",
      a: "En España, la lectura de un código en un taller cuesta entre 25 y 60 EUR, y hasta 90 EUR en concesionarios oficiales. Con un adaptador ELM327 (desde 20 EUR) y la app AutoDiag EU, lees tus códigos gratis y las veces que quieras.",
    },
    {
      q: "¿Borrar el código hace desaparecer el problema?",
      a: "No. Borrar apaga el testigo temporalmente, pero si la causa no se corrige, el código volverá en 50 a 200 km. Peor aún: justo antes de la ITV, borrar los códigos pone los monitores de preparación en estado 'no listo', lo que el inspector detecta al instante.",
    },
    {
      q: "¿El testigo del motor puede apagarse solo?",
      a: "Sí, en algunos casos. Si el problema era puntual (por ejemplo un tapón de depósito mal cerrado con código P0442), el testigo se apaga tras varios ciclos de arranque una vez resuelto. Pero no cuentes con ello: la mayoría de códigos requieren intervención.",
    },
    {
      q: "¿Cuáles son los códigos más comunes cuando se enciende el testigo?",
      a: "Los más frecuentes en coches europeos son P0420 (eficacia del catalizador), P0171 (mezcla pobre), P0300 (fallos de encendido), P0442 (fuga EVAP pequeña) y P0128 (termostato). Juntos, representan cerca del 60 por ciento de los testigos encendidos.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayout
        locale="es"
        title="Testigo del motor encendido: ¿qué hacer?"
        date="2026-04-10"
        author="AutoDiag EU"
        readingTime={8}
        category="Guía practica"
      >
        <p>
          Acaba de encenderse en tu salpicadero un pequeño testigo naranja
          con forma de motor. Te preguntas si debes parar inmediatamente,
          llamar a una grúa o seguir conduciendo. Respira: en el 90 por
          ciento de los casos, ese testigo no significa que tu coche se vaya
          a averiar en cinco minutos. Pero hay que hacerle caso. Aquí tienes
          exactamente lo que debes hacer, paso a paso.
        </p>

        <h2>1. Observa el color y el comportamiento del testigo</h2>
        <p>
          Lo primero útil es el estado del propio testigo. Puede tener tres
          formas: naranja fijo, naranja parpadeante o rojo. Cada una tiene
          un significado muy diferente.
        </p>
        <p>
          <strong>Naranja fijo:</strong> es el caso más común. La centralita
          del motor ha detectado una anomalía, pero no es crítica. Puedes
          conducir con normalidad, terminar tu trayecto, volver a casa. Pero
          en los próximos días, haz un diagnóstico para entender el problema.
          Cuanto más esperes, más caro puede salir.
        </p>
        <p>
          <strong>Naranja parpadeante:</strong> la cosa se pone seria. El
          parpadeo indica casi siempre fallos de encendido importantes. En
          cada fallo, combustible sin quemar llega al escape y
          sobrecalienta el catalizador. En pocas decenas de kilómetros,
          puedes fundir literalmente tu catalizador, convirtiendo una
          reparación de 70 EUR (bujías) en una factura de 1400 EUR. Conduce
          despacio, evita acelerones fuertes y llega a un taller rápido.
        </p>
        <p>
          <strong>Testigo rojo:</strong> parar. Ya sea temperatura del
          motor, presión de aceite o batería, un testigo rojo significa un
          problema inmediato que puede destruir tu motor si sigues. Para en
          cuanto puedas con seguridad, apaga el contacto y llama a
          asistencia.
        </p>

        <h2>2. Lee el código de avería</h2>
        <p>
          Un testigo del motor encendido es como una notificación del
          móvil: te dice que hay algo, pero no qué. Para saberlo realmente,
          hay que leer los códigos de avería almacenados en la centralita.
          Están estandarizados: empiezan por una letra (P para motor, C
          para chasis, B para carrocería, U para red) seguida de cuatro
          cifras. Un código P0420 significa siempre lo mismo, ya sea en un
          SEAT, un Peugeot o un Ford.
        </p>
        <p>
          Opción 1: taller. De 25 a 60 EUR solo por la lectura. Opción 2:
          adaptador ELM327 Bluetooth (desde 20 EUR) con AutoDiag EU.
          Conectas el adaptador al puerto OBD2 (debajo del volante en la
          mayoría de coches), abres la app y en diez segundos ves todos los
          códigos activos, explicados en español, con causas probables y
          estimación de costes.
        </p>

        <h2>3. Identifica la causa probable</h2>
        <p>
          Estos cinco códigos representan el 60 por ciento de los fallos
          más comunes en Europa:
        </p>
        <ul>
          <li>
            <Link href="/es/codes/p0420">P0420 &mdash; eficacia del catalizador</Link>
            : muy frecuente en coches de más de 8 años, ligado a la sonda
            lambda o al propio catalizador.
          </li>
          <li>
            <Link href="/es/codes/p0171">P0171 &mdash; mezcla pobre</Link>:
            a menudo una entrada de aire en el colector o un caudalímetro
            sucio.
          </li>
          <li>
            <Link href="/es/codes/p0300">P0300 &mdash; fallos de encendido</Link>
            : bujías o bobinas gastadas en la mayoría de casos.
          </li>
          <li>
            <Link href="/es/codes/p0442">P0442 &mdash; fuga EVAP pequeña</Link>
            : a menudo solo el tapón del depósito mal cerrado.
          </li>
          <li>
            <Link href="/es/codes/p0128">P0128 &mdash; termostato</Link>:
            motor que no alcanza temperatura, termostato bloqueado abierto.
          </li>
        </ul>

        <h2>4. Los 5 reflejos inmediatos</h2>
        <p>
          Antes incluso de leer códigos, comprueba estas cinco cosas que
          pueden apagar un testigo sin herramientas. Primero, aprieta bien
          el tapón del depósito: un tapón mal cerrado es responsable del 20
          por ciento de los testigos encendidos en Europa. Luego verifica
          el nivel de aceite: un nivel bajo puede disparar el testigo.
          Después el líquido refrigerante. Escucha también ruidos raros al
          ralentí &mdash; un silbido puede indicar entrada de aire, un
          tintineo una bujía defectuosa. Por último, anota si has notado un
          cambio reciente: pérdida de potencia, consumo alto, arranque
          difícil.
        </p>

        <h2>5. ¿Cuándo ir al taller?</h2>
        <p>
          Todo lo que afecta a la seguridad (frenos, dirección, airbags) o
          a sistemas anticontaminación complejos (catalizador, FAP, válvula
          EGR averiada) merece un profesional. Pero para intervenciones
          simples &mdash; bujías, caudalímetro sucio, tapón, sensor de
          temperatura &mdash; un tutorial de YouTube y un juego de llaves
          bastan. El error clásico es pagar 250 EUR en el taller por una
          intervención de 25 EUR de pieza y 15 minutos de trabajo. AutoDiag
          EU te ayuda a distinguir.
        </p>

        <h2>6. Cómo evitar que vuelva a pasar</h2>
        <p>
          La mejor manera de no ver el testigo encendido es el mantenimiento
          preventivo. Respeta los intervalos de cambio de aceite, cambia
          bujías cada 60&thinsp;000 km, limpia el caudalímetro una vez al
          año, y sobre todo: usa combustible de calidad. Un diagnóstico
          mensual con AutoDiag EU dura dos minutos y permite detectar
          problemillas antes de que se vuelvan grandes. También te evita
          sorpresas en la ITV: desde 2018, un testigo del motor encendido
          es causa directa de rechazo.
        </p>

        <h2>En resumen</h2>
        <p>
          Un testigo encendido no es una condena. Mira su color, lee el
          código, identifica la causa y actúa en consecuencia. Con AutoDiag
          EU y un adaptador de 20 EUR, tienes un diagnóstico profesional en
          el bolsillo. Ahorras 50 EUR cada visita al taller por una simple
          lectura, y conduces sabiendo exactamente qué pasa bajo el capó.
        </p>
      </ArticleLayout>
    </>
  );
}
