import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleES2_AveriasMasCarasComoEvitarlas() {
  const faq: FaqItem[] = [
    { q: "¿Cuál es la avería más cara en un coche de combustión?", a: "Normalmente, la rotura del motor: por ejemplo, tras romperse la correa de distribución o por circular sin presión de aceite. En híbridos y eléctricos, la batería de alta tensión." },
    { q: "¿Se pueden ver venir?", a: "Muchas sí. Un ruido, una mancha debajo del coche, más consumo o un código de avería suelen aparecer semanas antes. Otras llegan sin avisar." },
    { q: "¿Compensa una garantía mecánica en un coche usado?", a: "Depende de la letra pequeña. Mira qué piezas excluye, si reembolsa solo una parte cuando el coche tiene muchos kilómetros y qué mantenimiento te exige justificar." },
    { q: "¿Cómo sé si un presupuesto es razonable?", a: "Pide dos o tres por escrito, con referencias de piezas y horas de mano de obra. Pregunta por una pieza de calidad de primer equipo o por una reconstruida." },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="es"
        title={"Las averías más caras del coche y cómo evitarlas"}
        date="2026-12-29"
        author="AutoDiag EU"
        readingTime={3}
        category={"Costes de reparación"}
      >
        <p>{"Una avería rara vez sale cara por una sola pieza. Sale cara porque una pieza pequeña arrastra a otra grande. Si conoces esas cadenas, sabes dónde merece la pena prevenir."}</p>
        <h2>{"1. Correa o cadena de distribución"}</h2>
        <p>{"Si la correa se rompe, en muchos motores las válvulas chocan con los pistones. La correa casi nunca avisa. Respeta el intervalo del fabricante, en kilómetros "}<strong>{"y"}</strong>{" en años. La cadena, en cambio, suele sonar al arrancar en frío: llévala a revisar pronto."}</p>
        <h2>{"2. Motor roto por falta de aceite"}</h2>
        <p>{"Con poco aceite, los casquillos se destruyen enseguida. Mira el nivel una vez al mes. Si se enciende el testigo rojo de aceite, para de inmediato: "}<Link href="/es/blog/testigo-aceite-encendido-que-hacer">{"qué hacer paso a paso"}</Link>{"."}</p>
        <h2>{"3. Turbo"}</h2>
        <p>{"El turbo depende de un aceite limpio. Un silbido nuevo, humo azul y pérdida de fuerza son las señales típicas. Antes de cambiarlo hay que saber por qué ha fallado, por ejemplo un conducto de aceite obstruido. Si no, el nuevo también morirá."}</p>
        <h2>{"4. Cambio automático o de doble embrague"}</h2>
        <p>{"Tirones al salir, cambios que tardan o el indicador de marcha parpadeando son avisos. En muchas cajas, cambiar el aceite según el fabricante alarga la vida útil."}</p>
        <h2>{"5. Filtro de partículas"}</h2>
        <p>{"Se obstruye con muchos trayectos cortos. Si reaccionas pronto, a menudo basta con limpiarlo. Hay que arreglar también la causa, como un inyector defectuoso."}</p>
        <h2>{"6. Catalizador"}</h2>
        <p>{"Casi nunca muere solo. Antes ha fallado otra cosa: fallos de encendido, mezcla demasiado rica o consumo de aceite. Más información: "}<Link href="/es/blog/catalizador-obstruido-sintomas">{"catalizador obstruido"}</Link>{"."}</p>
        <h2>{"7. Junta de culata"}</h2>
        <p>{"Suele llegar tras un sobrecalentamiento. Si la temperatura entra en la zona roja, para y apaga el motor. No abras nunca el depósito de refrigerante en caliente."}</p>
        <h2>{"8. Batería de alta tensión"}</h2>
        <p>{"En híbridos y eléctricos, el fabricante suele dar a la batería una garantía propia y más larga. Al comprar usado, pide el libro de garantía y un certificado del estado de la batería."}</p>
        <h2>{"Lo que previene de verdad"}</h2>
        <ul>
          <li>{"Mantenimiento según el fabricante, no a ojo."}</li>
          <li>{"Una vez al mes, mirar aceite y refrigerante, y echar un vistazo debajo del coche."}</li>
          <li>{"Leer los códigos en cuanto se enciende un testigo, en vez de esperar."}</li>
          <li>{"Tomarse en serio los ruidos nuevos y apuntar cuándo aparecen."}</li>
        </ul>
        <p>{"Tienes una rutina fija en la "}<Link href="/es/blog/revision-visual-coche-5-puntos">{"revisión visual en cinco puntos"}</Link>{"."}</p>
      </ArticleLayoutV2>
    </>
  );
}
