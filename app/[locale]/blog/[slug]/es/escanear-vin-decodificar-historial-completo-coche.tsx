import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleESEscanearVIN() {
  const faq: FaqItem[] = [
    {
      q: "&iquest;Que es un VIN y donde encontrarlo?",
      a: "El VIN (Vehicle Identification Number) es un número único de 17 caracteres grabado en cada vehículo desde 1981. Se encuentra grabado en la parte baja del parabrisas lado conductor, en el marco de la puerta del conductor, bajo el capo en una placa del fabricante y en el permiso de circulación. La Visión IA lee directamente los 17 caracteres fotografiando la placa o la gravura.",
    },
    {
      q: "&iquest;Que contiene exactamente el VIN?",
      a: "El VIN se descompone en tres secciones: WMI (3 caracteres, identifica al fabricante y el país), VDS (6 caracteres, describe el modelo, carrocería y motorizacion), VIS (8 caracteres, incluye año modelo, fabrica de montaje y número de serie). Cada carácter tiene un significado preciso y no puede inventarse.",
    },
    {
      q: "&iquest;Un escaneo VIN da el historial completo del vehículo?",
      a: "Da acceso al historial agregado por las bases europeas: declaraciones de accidentes, kilometrajes sucesivos en ITV, mantenimientos declarados en concesionarios, llamadas a revisión. La profundidad depende del país de origen y de la cooperación de los servicios oficiales. Es incomparable con un simple escaneo de matrícula.",
    },
    {
      q: "&iquest;Por que el VIN es más fiable que la matrícula para comprar?",
      a: "Porque la matrícula puede reemplazarse, cambiarse, falsificarse. El VIN esta grabado en el metal, acompana al vehículo toda su vida. Un vehículo cuyo VIN no coincide con el permiso probablemente es robado o manipulado. Es el número de seguridad del coche.",
    },
    {
      q: "&iquest;Hay riesgos de confidencialidad al escanear un VIN?",
      a: "Para tu propio vehículo, ninguno. Para un vehículo que quieres comprar, estas en tu derecho de consultar su historial &mdash; el vendedor esta incluso obligado a comunicar ciertas informaciones en Europa. AutoDiag&nbsp;EU no almacena los VIN escaneados en un perfil vinculado a tu identidad.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="es"
        title="Escanear el VIN: decodificar el historial completo de un coche"
        date="2026-04-13"
        author="AutoDiag EU"
        readingTime={9}
        category="Compra de ocasion"
      >
        <p>
          Diecisiete caracteres. Es todo lo que hace falta para conocer
          toda la historia de un coche. El VIN (Vehicle Identification
          Number) es el verdadero ADN del vehículo: codifica fabricante,
          fabrica, año modelo, tipo de motor, carrocería, y cada
          ejemplar recibe un número de serie único. Escanear ese VIN con
          tu móvil es abrir un expediente completo en dos segundos
          &mdash; y evitar, en caso de compra de ocasión, miles de euros
          de mala sorpresa.
        </p>

        <h2>La anatomía de los 17 caracteres</h2>
        <p>
          El VIN esta estandarizado mundialmente desde 1981. Los tres
          primeros caracteres forman el WMI (World Manufacturer
          Identifier): designan país y fabricante. WDB para
          Mercedes-Benz en Alemania, VF1 para Renault en Francia, WVW
          para Volkswagen en Alemania. Los seis siguientes forman el VDS
          (Vehicle Descriptor Section): codifican modelo, carrocería,
          motorizacion y a veces el sistema de retención. Los ocho
          últimos forman el VIS (Vehicle Identifier Section): el décimo
          carácter es el año modelo (A&nbsp;= 2010, B&nbsp;= 2011, etc.,
          saltando I, O, Q, U, Z), el undécimo es la fabrica de montaje,
          los seis últimos el número de serie único.
        </p>

        <h2>Lo que capta el OCR Visión IA</h2>
        <p>
          El VIN esta grabado o colocado en varios puntos del coche. El
          más accesible es la parte baja del parabrisas lado conductor,
          visible desde fuera a través del cristal. La gravura es
          pequeña, reflectante, a veces tapada por suciedad. La Visión
          IA gestiona estas condiciones: iguala la exposición, elimina
          reflejos y lee los 17 caracteres con tolerancia a las
          confusiones clásicas (cero contra O, uno contra I). También
          puede leer el VIN en la placa del fabricante bajo el capo, o
          incluso en una foto del permiso de circulación.
        </p>

        <h2>La compra de ocasión que cambia de naturaleza</h2>
        <p>
          Escenario típico: respondes a un anuncio de un Audi A4 Avant
          2.0 TDI de 2016, 145&nbsp;000&nbsp;km anunciados. El vendedor
          tiene facturas de mantenimiento, el coche parece limpio, todo
          parece bien. Escaneas el VIN con tu móvil. La respuesta llega
          en tres segundos: el año modelo es 2016, pero el kilometraje
          medio registrado en la última ITV (hace 14&nbsp;meses) era
          168&nbsp;000&nbsp;km. Conclusión: el cuentakilómetros se
          rebobino 23&nbsp;000&nbsp;km. Te vas. Este fraude es el más
          común del mercado de segunda mano y la Visión IA lo detecta en
          tres segundos.
        </p>

        <h2>Las llamadas a revisión olvidadas</h2>
        <p>
          Cada fabricante emite regularmente campanas de llamada a
          revisión por defectos identificados tras la comercializacion.
          Airbag Takata, válvula EGR, bomba de alta presión, módulo ABS,
          inyectores &mdash; la lista es larga. El propietario deberia
          recibir una carta, pero con cambios de dirección, ventas
          sucesivas y cartas perdidas, muchos vehículos ruedan con
          defectos sin corregir. El escaneo VIN consulta las bases del
          fabricante y te muestra la lista de llamadas aplicables a ese
          vehículo preciso, con su estado. Si una esta abierta, puedes
          exigir su gestión gratuita en un concesionario antes de la
          compra.
        </p>

        <h2>El pedido de piezas sin error</h2>
        <p>
          Otro uso, menos espectacular pero muy práctico: el pedido de
          piezas. Cuando pides una pastilla de freno para un SEAT León,
          hay a menudo tres o cuatro referencias distintas según el tipo
          de frenos (diámetro de disco), nivel de acabado, año de
          producción exacto. El VIN transmite esa info precisa al
          vendedor que encuentra la buena referencia a la primera. Se
          acabaron las idas y venidas al proveedor, los errores a
          30&nbsp;EUR de gastos de devolución. Para el mantenimiento
          regular, lee también el artículo sobre el{" "}
          
          diagnóstico preventivo
          
          .
        </p>

        <h2>El seguro y los presupuestos</h2>
        <p>
          Cuando pides un presupuesto de seguro, las compañías a veces
          pidén solo la matrícula, a veces el VIN completo. Los
          presupuestos basados en VIN son mas precisos porque tienen en
          cuenta el modelo exacto, el nivel de equipamiento y las
          eventuales modificaciones declaradas. Un escaneo VIN antes de
          hacer jugar la competencia puede variar el presupuesto entre
          10 y 25&nbsp;% en un sentido u otro. Para un presupuesto
          anual típico de 600 a 1200&nbsp;EUR, son 60 a 300&nbsp;EUR
          anuales potencialmente ahorrados.
        </p>

        <h2>Los límites y la confidencialidad</h2>
        <p>
          El escaneo VIN no da todo. Los accidentes no declarados no
          aparecen en las bases. Las intervenciones en talleres
          independientes no siempre se registran. La profundidad del
          historial depende del país: España, Francia, Alemania y
          Bélgica tienen bases ITV sólidas, otros países son mas
          lagunosos. En cuanto a privacidad, AutoDiag&nbsp;EU no asocia
          el VIN escaneado a tu cuenta personal, y las consultas se
          purgan a los siete dias. Consultas, decides, olvidas. Para
          complementar con una verificación electrónica, pasa por un
          escaneo OBD2 que revela los códigos en memoria como el{" "}
          <Link href="/es/codes/p0011">P0011</Link> a menudo ligado a
          un mantenimiento descuidado de la distribución.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
