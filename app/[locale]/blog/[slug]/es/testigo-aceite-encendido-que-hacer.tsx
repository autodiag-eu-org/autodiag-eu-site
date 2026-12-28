import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleES2_TestigoAceiteEncendidoQueHacer() {
  const faq: FaqItem[] = [
    { q: "Testigo de aceite rojo: ¿qué hago?", a: "Para en un lugar seguro y apaga el motor de inmediato. El rojo avisa de falta de presión de aceite. Cada minuto de más puede destruir el motor. No sigas «solo hasta casa»." },
    { q: "Testigo de aceite amarillo: ¿puedo seguir?", a: "El amarillo o naranja suele avisar de un nivel bajo. Compruébalo el mismo día y rellena. Después puedes continuar. Si tienes que rellenar a menudo, hay que buscar la causa." },
    { q: "El nivel está bien, pero el testigo rojo sigue. ¿Y ahora?", a: "Deja el motor apagado y llama a la grúa. Puede ser solo el sensor, pero también la bomba de aceite o la rejilla de aspiración obstruida. Solo una medición de presión lo aclara." },
    { q: "¿Qué aceite puedo echar en una emergencia?", a: "Lo mejor es el que indica el manual. Si no lo encuentras, un aceite de motor parecido es mejor, por poco tiempo, que quedarse corto. Díselo al taller en el próximo cambio." },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="es"
        title={"Testigo de aceite encendido: ¿parar o seguir?"}
        date="2026-12-29"
        author="AutoDiag EU"
        readingTime={3}
        category={"Diagnóstico"}
      >
        <p>{"En ningún otro testigo importa tanto el color. El rojo habla de presión y es una emergencia. El amarillo habla de nivel y te deja tiempo para mirar la varilla."}</p>
        <h2>{"Testigo rojo: los primeros minutos"}</h2>
        <ul>
          <li>{"Luces de emergencia, parar en un lugar seguro y apagar el motor."}</li>
          <li>{"Esperar unos diez minutos para que el aceite baje."}</li>
          <li>{"Comprobar el nivel con la varilla, en llano."}</li>
          <li>{"Si está por debajo del mínimo, rellenar hasta quedar entre mínimo y máximo."}</li>
          <li>{"Arrancar un momento. Si el testigo se apaga en pocos segundos, ir despacio al taller más cercano y buscar la causa."}</li>
          <li>{"Si sigue encendido, o si ya había aceite suficiente, apagar el motor y pedir una grúa."}</li>
        </ul>
        <h2>{"Por qué corre tanta prisa"}</h2>
        <p>{"El cigüeñal y el árbol de levas giran sobre una capa finísima de aceite. Sin presión, el metal roza con el metal. Una bomba averiada se convierte enseguida en un motor roto."}</p>
        <h2>{"Testigo amarillo: nivel o mantenimiento"}</h2>
        <p>{"Según el coche, el amarillo indica nivel bajo o que toca cambiar el aceite. El manual dice qué significa en tu modelo. Algunos coches ya no llevan varilla: el nivel se consulta en el menú del cuadro."}</p>
        <h2>{"Causas habituales del testigo rojo"}</h2>
        <ul>
          <li>{"Falta de aceite por consumo o por una fuga"}</li>
          <li>{"Bomba de aceite averiada o rejilla de aspiración obstruida"}</li>
          <li>{"Casquillos gastados, a menudo con golpeteo"}</li>
          <li>{"Sensor de presión averiado o cable dañado"}</li>
        </ul>
        <h2>{"Cómo mirar bien el nivel"}</h2>
        <p>{"Aparca en llano, apaga el motor y espera unos minutos. Limpia la varilla, métela hasta el fondo y sácala. El nivel debe quedar entre las dos marcas. Pasarse también es malo. Con una vez al mes basta, y siempre antes de un viaje largo."}</p>
        <h2>{"Se enciende al dar el contacto"}</h2>
        <p>{"Es lo correcto: el coche comprueba sus testigos. El rojo debe apagarse poco después de arrancar. Si no lo hace, vale todo lo anterior."}</p>
        <h2>{"El coche gasta aceite"}</h2>
        <p>{"Cierto consumo es normal según el motor; el fabricante indica un máximo. Si aumenta de golpe, puede ser una fuga, el turbo o los segmentos gastados. Busca primero "}<Link href="/es/blog/mancha-debajo-del-coche">{"manchas debajo del coche"}</Link>{"."}</p>
      </ArticleLayoutV2>
    </>
  );
}
