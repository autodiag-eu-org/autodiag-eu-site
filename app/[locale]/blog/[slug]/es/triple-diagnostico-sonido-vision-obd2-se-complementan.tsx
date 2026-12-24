import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleESTripleDiagnostico() {
  const faq: FaqItem[] = [
    {
      q: "&iquest;Por que combinar tres tecnologías en vez de una?",
      a: "Porque ninguna tecnología por si sola cubre todas las averías. El OBD2 lee los códigos de fallo guardados por la centralita, el escaneo sonoro oye los desgastes mecánicos que la ECU ignora, y la visión IA detecta las anomalías visibles (fugas, óxido, neumáticos). Juntas, las tres capas se cruzan y producen un diagnóstico que supera con frecuencia el 90&nbsp;% de confianza.",
    },
    {
      q: "&iquest;Cual es una avería típica que una sola tecnología falla?",
      a: "Un rodamiento de cigueenal que empieza a fatigarse: el OBD2 no ve nada porque no se dispara ningún código, la visión IA no accede al interior del cárter, pero el escaneo sonoro detecta la firma acústica del 5&nbsp;% de desgaste anormal. A la inversa, una fuga de liquido de frenos en el cilindro principal no se oye pero se ve al instante.",
    },
    {
      q: "&iquest;Necesito obligatoriamente un adaptador OBD2?",
      a: "No, puedes empezar solo con el escaneo sonoro y la visión IA. El adaptador ELM327 añade una tercera capa que mejora la confianza cuando hay un código, pero la app funciona perfectamente sin.",
    },
    {
      q: "&iquest;Como fusiona la app las tres fuentes?",
      a: "La capa 5 del pipeline, llamada fusión de sensores, aplica reglas expertas: si un código P0300 llega al mismo tiempo que una firma sonora de fallo de encendido con mas del 75&nbsp;% de confianza, el veredicto pasa de vigilar a certero.",
    },
    {
      q: "&iquest;Funciona el triple diagnóstico en todas las marcas?",
      a: "Si para la parte sonora y visión, que solo dependen del teléfono. Para el OBD2, la compatibilidad depende del protocolo: más de 677 vehículos europeos soportados, con capas de fallback para protocolos antiguos.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="es"
        title="Triple diagnóstico: como sonido, visión y OBD2 se complementan"
        date="2026-04-14"
        author="AutoDiag EU"
        readingTime={10}
        category="Tecnologia"
      >
        <p>
          Hay tres maneras de hacer hablar a un coche: preguntarle,
          escucharle y mirarle. AutoDiag EU es la única herramienta de
          consumo que combina esas tres aproximaciones en una misma
          aplicación. Cada una tiene sus fuerzas, cada una sus ángulos
          muertos, y es precisamente cruzandolas como se obtiene un
          diagnóstico digno de un taller especializado &mdash; sin la
          factura del taller especializado.
        </p>

        <h2>Capa 1: el OBD2, la voz de la centralita</h2>
        <p>
          La centralita del motor habla un idioma normalizado desde 2001
          en Europa. Vía un pequeño adaptador ELM327 BLE conectado bajo
          el volante, cualquier teléfono puede leer los códigos
          guardados, los valores PID en tiempo real (régimen, temperatura,
          lambda, avance al encendido) y disparar tests específicos. Es
          rápido, quirúrgico, y un código como{" "}
          <Link href="/es/codes/p0420">P0420</Link> te dice enseguida que
          el catalizador esta al final.
        </p>
        <p>
          Pero el OBD2 tiene un defecto mayor: solo ve lo que la
          centralita sabe ver. Un rodamiento de rueda gastado, una correa
          que empieza a resbalar, un amortiguador que gotea, nada de eso
          dispara código. Los sensores estan concentrados en combustión y
          descontaminacion. Todo lo demás es invisible para el.
        </p>

        <h2>Capa 2: el escaneo sonoro, el oído que no se cansa</h2>
        <p>
          Nuestro SVM con kernel RBF, entrenado sobre 3963 grabaciones,
          reconoce once clases de averías solo a partir de una muestra de
          pocos segundos. Distingue un golpeteo de biela de un ruido de
          balancines, un silbido de turbo sano de uno que anuncia la
          rotura de los cojinetes, un soplo de fuga de escape de una
          entrada de aire en la admisión. Tu oído no sabe hacer esas
          distinciones. Se satura hacia los 15&nbsp;kHz; la IA trabaja
          sobre 56 características espectrales y temporales hasta
          22&nbsp;kHz.
        </p>
        <p>
          El escaneo sonoro cubre el punto ciego del OBD2: oye el
          desgaste mecánico antes de que la centralita dispare el menor
          código.
        </p>

        <h2>Capa 3: la visión IA, el ojo que no se cansa</h2>
        <p>
          Una foto del suelo bajo el coche puede contener mas información
          que un escaneo completo. El color del liquido delata la
          naturaleza de la fuga, el tamaño de la mancha índica la
          velocidad de la perdida, la posición bajo el vehículo senala el
          componente culpable. La visión IA hace todo eso en dos segundos
          y después pasa a los neumáticos, las pastillas vistas entre los
          radios de llanta, la corrosión naciente bajo el paso de rueda.
        </p>

        <h2>Cuando las tres capas convergen</h2>
        <p>
          Un caso real. Un Peugeot 308 1.6 HDi saca el código P0299
          &mdash; sobrevelocidad turbo baja. El código solo tiene cinco
          causas posibles. El escaneo sonoro lanzado a continuación
          muestra 82&nbsp;% de confianza en un silbido de turbo anormal.
          La visión IA, sobre una foto del motor, detecta una huella de
          aceite en el manguito de admisión lado turbo. Veredicto
          consolidado: manguito perforado después del turbo. Tiempo total
          de diagnóstico: menos de cinco minutos. Tiempo de taller
          tradicional para el mismo veredicto: entre una hora y dos horas,
          facturadas.
        </p>

        <h2>La triangulación, clave de la confianza</h2>
        <p>
          Un diagnóstico aislado siempre puede equivocarse. Un diagnóstico
          que cruza tres fuentes independientes es casi imposible de
          discutir. Es el principio de los sistemas críticos en aviación
          &mdash; tres sensores, mayoría ganadora. Aplicamos la misma
          lógica al coche.
        </p>

        <h2>Una filosofía más que un gadget</h2>
        <p>
          Este triple enfoque no es un argumento de marketing, es una
          necesidad técnica. Demasiadas aplicaciones se limitan a leer
          códigos OBD2 y traducirlos &mdash; útil pero incompleto. Hemos
          construido las tres capas en paralelo porque es la única forma
          honesta de pretender diagnosticar un coche con un teléfono.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
