import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleES2_TestigoEspEncendidoCausas() {
  const faq: FaqItem[] = [
    { q: "¿Puedo seguir conduciendo con el testigo ESP encendido?", a: "Si solo está encendido el del ESP, el freno normal sigue funcionando. Conduce con cuidado y ve directo al taller, sobre todo si llueve. Si además se enciende el testigo rojo de freno o notas el pedal blando, para y pide una grúa." },
    { q: "¿Qué diferencia hay entre ABS y ESP?", a: "El ABS evita que las ruedas se bloqueen al frenar. El ESP frena ruedas sueltas cuando el coche derrapa. Los dos usan los mismos sensores de rueda, por eso a menudo se encienden juntos." },
    { q: "¿Por qué parpadea en marcha?", a: "Si parpadea un momento sobre suelo resbaladizo, el sistema está actuando. Es normal. Si se queda fijo, está averiado o desconectado." },
    { q: "¿Puedo leer la avería yo mismo?", a: "No siempre. Las averías del ESP se guardan en la centralita de frenos. Los aparatos OBD2 sencillos suelen leer solo el motor. Antes de comprar uno, confirma que lee el ABS/ESP de tu modelo." },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="es"
        title={"Testigo ESP encendido: causas y qué hacer"}
        date="2026-12-29"
        author="AutoDiag EU"
        readingTime={3}
        category={"Diagnóstico"}
      >
        <p>{"Un testigo ESP fijo significa que la ayuda contra los derrapes está desactivada. El coche anda y frena, pero en una emergencia te falta ese apoyo. Desde 2014 el ESP es obligatorio en los coches nuevos en la UE."}</p>
        <h2>{"Primero: ¿está solo desconectado?"}</h2>
        <p>{"Muchos coches tienen un botón «ESP OFF». Púlsalo una vez y vuelve a arrancar. Si el testigo sigue, hay una avería."}</p>
        <h2>{"Causa 1: sensor de velocidad de rueda"}</h2>
        <p>{"Hay uno en cada rueda, expuesto a suciedad, agua y sal. Un anillo magnético oxidado en el rodamiento o un cable dañado provocan el mismo fallo. Un buen taller mide la señal antes de cambiar el sensor."}</p>
        <h2>{"Causa 2: sensor de ángulo del volante"}</h2>
        <p>{"Después de trabajar en la dirección o la suspensión, o tras una alineación, el punto cero puede quedar mal. Muchas veces basta con reajustarlo con el equipo de diagnosis."}</p>
        <h2>{"Causa 3: interruptor del pedal de freno"}</h2>
        <p>{"Indica al coche que estás frenando. Si falla, la información no cuadra con el resto. Una prueba fácil: ¿se encienden y se apagan las luces de freno? Pide a alguien que mire detrás del coche."}</p>
        <h2>{"Causa 4: tensión demasiado baja"}</h2>
        <p>{"Una batería débil puede encender varios testigos a la vez después de arrancar. Si pasa sobre todo con frío, revisa primero la "}<Link href="/es/blog/bateria-coche-debil-senales">{"batería"}</Link>{"."}</p>
        <h2>{"Causa 5: sensor de giro o bloque hidráulico"}</h2>
        <p>{"Es menos frecuente y más caro. Antes de cambiar el bloque hidráulico hay que comprobar cables, conectores y fusibles. Algunos especialistas reparan estas centralitas."}</p>
        <h2>{"Testigo ESP e ITV"}</h2>
        <p>{"Un testigo de ABS o ESP que se queda encendido es un defecto en la ITV. Repáralo antes."}</p>
        <h2>{"Qué contar en el taller"}</h2>
        <ul>
          <li>{"Desde cuándo está encendido y qué otros testigos hay."}</li>
          <li>{"Si aparece con lluvia, en curvas o justo al arrancar."}</li>
          <li>{"Si hace poco se tocaron ruedas, frenos, dirección o batería."}</li>
        </ul>
        <p>{"Estas tres respuestas suelen ahorrar una hora de búsqueda. Sobre los demás testigos: "}<Link href="/es/blog/testigo-motor-encendido-que-hacer">{"testigo del motor encendido"}</Link>{"."}</p>
      </ArticleLayoutV2>
    </>
  );
}
