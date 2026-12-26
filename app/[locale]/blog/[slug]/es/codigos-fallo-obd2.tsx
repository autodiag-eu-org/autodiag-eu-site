import { ArticleLayout } from "../_shared/ArticleLayout";

export function ArticleESCodigosFalloOBD2() {
  return (
    <ArticleLayout
      locale="es"
      title="Cómo leer un código de fallo OBD2 &mdash; guía completa"
      date="2026-03-15"
      author="AutoDiag EU"
      readingTime={8}
      category="Tutorial"
    >
      <p>
        Se enciende el testigo del motor en tu salpicadero y no sabes qué
        significa. Tranquilo, no eres el único. Cada día, miles de conductores
        en España y en toda Europa se enfrentan a este pequeño icono naranja
        que genera estrés innecesario. La buena noticia es que, con un mínimo
        de conocimiento y la herramienta adecuada, puedes entender tú mismo
        qué le pasa a tu coche &mdash; sin necesidad de ir al taller.
      </p>
      <p>
        En esta guía completa te explicamos paso a paso cómo leer un código de
        fallo OBD2, qué significan esos códigos y cómo actuar en cada caso.
        Tanto si tienes un SEAT, un Renault, un Volkswagen, un BMW o un
        Peugeot, el proceso es el mismo.
      </p>

      <h2>&iquest;Qué es el OBD2?</h2>
      <p>
        OBD2 significa <strong>On-Board Diagnostics, versión 2</strong>. Es un
        sistema estandarizado que llevan todos los coches de gasolina vendidos
        en Europa desde 2001 y todos los diésel desde 2004. La centralita
        (ECU) de tu coche monitoriza constantemente decenas de sensores
        &mdash; sonda lambda, caudalímetro, sensor de presión del turbo,
        temperatura del refrigerante, etc. Cuando un valor sale de los
        parámetros normales, la centralita almacena un <strong>código de
        avería</strong> (también llamado DTC, por Diagnostic Trouble Code) y
        enciende el testigo del motor.
      </p>
      <p>
        Con un lector OBD2 &mdash; ya sea un dongle físico como el Vgate iCar
        Pro (unos 25&nbsp;&euro;) o una app como AutoDiag EU &mdash; puedes
        conectarte a la centralita y leer esos códigos. Es como hablar
        directamente con el cerebro de tu coche.
      </p>

      <h2>&iquest;Dónde está el conector OBD2?</h2>
      <p>
        El conector OBD2 es una toma de 16 pines que, por normativa, debe
        estar accesible desde el asiento del conductor. En la mayoría de
        coches europeos lo encontrarás en una de estas ubicaciones:
      </p>
      <ul>
        <li>Debajo del salpicadero, a la izquierda del volante (la más común)</li>
        <li>Detrás de una tapa en la zona de la caja de fusibles interior</li>
        <li>En la consola central, cerca de la palanca de cambios</li>
        <li>En el hueco del reposapiernas del conductor</li>
      </ul>
      <p>
        Si no lo encuentras, busca en el manual del propietario o simplemente
        introduce tu marca y modelo en la app AutoDiag EU &mdash; te indicamos
        la ubicación exacta.
      </p>

      <h2>&iquest;Cómo se estructuran los códigos de fallo?</h2>
      <p>
        Un código de fallo OBD2 siempre tiene el mismo formato: una letra
        seguida de cuatro cifras. La letra indica el sistema afectado:
      </p>
      <ul>
        <li><strong>P</strong> &mdash; Tren motriz (Powertrain): motor y transmisión</li>
        <li><strong>C</strong> &mdash; Chasis: suspensión, dirección, frenos</li>
        <li><strong>B</strong> &mdash; Carrocería (Body): airbags, climatización, cierre centralizado</li>
        <li><strong>U</strong> &mdash; Red de comunicación: fallos en el bus CAN</li>
      </ul>
      <p>
        La primera cifra indica si el código es genérico (0) o específico del
        fabricante (1). Las tres cifras restantes identifican el subsistema y
        la avería concreta. Ejemplo: <strong>P0420</strong> &mdash; P
        (motor), 0 (genérico), 4 (sistema de escape), 20 (rendimiento del
        catalizador por debajo del umbral).
      </p>

      <h2>3 códigos comunes explicados</h2>

      <h3>P0420 &mdash; Rendimiento del catalizador por debajo del umbral</h3>
      <p>
        Es uno de los códigos más frecuentes en Europa. Significa que el
        catalizador no está convirtiendo los gases contaminantes con
        suficiente eficiencia. Las causas más habituales son: catalizador
        desgastado por la edad (muy común a partir de 150.000 km), sonda
        lambda deteriorada o fugas en el escape. El coste de reparación va
        desde 150&nbsp;&euro; si es la sonda lambda hasta
        800&ndash;1.500&nbsp;&euro; si hay que cambiar el catalizador completo.
        Es un motivo seguro de rechazo en la ITV.
      </p>

      <h3>P0171 &mdash; Mezcla demasiado pobre (banco 1)</h3>
      <p>
        La centralita detecta que entra demasiado aire o muy poco combustible.
        Los culpables habituales: filtro de aire sucio, caudalímetro averiado,
        inyectores obstruidos o una fuga de vacío en la admisión. Si tu coche
        tironea al acelerar, consume más de lo normal o el ralentí es
        inestable, probablemente verás este código. Coste:
        50&ndash;400&nbsp;&euro; según la causa.
      </p>

      <h3>P0300 &mdash; Fallos de encendido múltiples detectados</h3>
      <p>
        El motor falla en varios cilindros. Es un código serio que no debes
        ignorar. Puede deberse a bujías gastadas (lo más barato,
        30&ndash;80&nbsp;&euro;), bobinas de encendido defectuosas
        (100&ndash;300&nbsp;&euro;) o problemas de compresión más graves. Si
        notas vibraciones fuertes, pérdida de potencia o un olor a gasolina
        sin quemar, ve al taller cuanto antes.
      </p>

      <h2>&iquest;Como leer estos códigos con AutoDiag EU?</h2>
      <ol>
        <li>Conecta tu dongle ELM327 BLE al conector OBD2 del coche</li>
        <li>Abre la app AutoDiag EU y activa el Bluetooth</li>
        <li>La app detecta el dongle automáticamente y se conecta</li>
        <li>Pulsa &laquo;Leer códigos de avería&raquo;</li>
        <li>En segundos, ves la lista de códigos con una explicación clara en español</li>
        <li>Para cada código: causas probables, nivel de gravedad, coste estimado y si puedes seguir conduciendo o no</li>
      </ol>
      <p>
        Además, el asistente mecánico con IA de AutoDiag EU te explica el
        problema con palabras sencillas, como lo haría un amigo mecánico de
        confianza. Sin jerga técnica innecesaria.
      </p>

      <h2>&iquest;Cuándo hay que ir al taller?</h2>
      <p>
        AutoDiag EU te indica con un semáforo el nivel de gravedad de cada
        avería. Si ves rojo (gravedad alta o crítica), no lo demores: pide
        cita en un taller de confianza. Si ves amarillo (gravedad media),
        puedes seguir conduciendo pero programa una revisión pronto. Si ves
        verde (gravedad baja), monitorízalo y revisa en tu próximo
        mantenimiento.
      </p>

      <h2>Errores que debes evitar</h2>
      <ul>
        <li>
          <strong>Borrar códigos sin entender la causa</strong> &mdash; El
          testigo se apagará temporalmente, pero el problema sigue ahí y
          volverá a encenderse.
        </li>
        <li>
          <strong>Confiar ciegamente en un único código</strong> &mdash; Un
          P0420 puede ser la sonda lambda, no siempre el catalizador. El
          contexto importa.
        </li>
        <li>
          <strong>Ignorar el testigo durante meses</strong> &mdash; Un
          problema menor puede convertirse en una avería costosa. Y no pasarás
          la ITV.
        </li>
        <li>
          <strong>Comprar la pieza más barata online</strong> &mdash; A veces
          lo barato sale caro. Consulta siempre el diagnóstico completo antes
          de actuar.
        </li>
      </ul>

      <h2>En resumen</h2>
      <p>
        Leer un código de fallo OBD2 es mucho más sencillo de lo que parece.
        Con un dongle de 25&nbsp;&euro; y una app como AutoDiag EU, puedes
        saber en segundos qué le pasa a tu coche, evaluar la gravedad del
        problema y decidir si puedes solucionarlo tú mismo o si necesitas un
        profesional. Es la forma más inteligente de cuidar tu coche &mdash; y
        tu bolsillo.
      </p>
    </ArticleLayout>
  );
}
