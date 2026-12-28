import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleES2_BateriaCocheDebilSenales() {
  const faq: FaqItem[] = [
    { q: "¿Qué tensión tiene una batería en buen estado?", a: "Tras varias horas en reposo, unos 12,6 voltios o más. Con 12,4 está a unas tres cuartas partes y con 12,2 a la mitad, más o menos. Son valores para las baterías de plomo de 12 voltios habituales." },
    { q: "¿Cuánto dura una batería?", a: "Depende del clima, de los trayectos cortos y del equipamiento. A partir del cuarto o quinto año conviene hacer una prueba antes del invierno; en muchos talleres es cuestión de minutos." },
    { q: "¿Puedo poner una batería normal en lugar de una AGM?", a: "No. Si el coche lleva de serie una AGM o una EFB, necesitas el mismo tipo. Una normal no aguanta mucho tiempo las cargas y descargas del Start-Stop." },
    { q: "¿Por qué hay que registrar la batería nueva?", a: "Muchos coches modernos adaptan la carga a la edad y al tamaño de la batería. Tienen que saber que hay una nueva. El manual o el taller te dirán si es el caso de tu modelo." },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="es"
        title={"Batería del coche débil: señales y cómo medirla"}
        date="2026-12-29"
        author="AutoDiag EU"
        readingTime={3}
        category={"Diagnóstico"}
      >
        <p>{"Una batería rara vez falla sin avisar. Lo normal es que el arranque sea cada vez más perezoso durante semanas. Si la mides entonces, no te quedarás tirado el primer día de frío."}</p>
        <h2>{"Las señales más frecuentes"}</h2>
        <ul>
          <li>{"El motor de arranque gira más lento, sobre todo por la mañana y con frío."}</li>
          <li>{"El Start-Stop ya no apaga el motor."}</li>
          <li>{"El reloj o las emisoras se han desajustado."}</li>
          <li>{"Varios testigos se encienden y se apagan justo después de arrancar."}</li>
          <li>{"Solo se oye un clic al intentar arrancar."}</li>
        </ul>
        <p>{"El Start-Stop también se desactiva por otros motivos, como el frío o el aire acondicionado. Solo si falta siempre hay que sospechar de la batería."}</p>
        <h2>{"Medirla tú mismo"}</h2>
        <p>{"Necesitas un multímetro sencillo."}</p>
        <ul>
          <li><strong>{"En reposo:"}</strong>{" deja el coche parado unas horas y mide en los bornes. Unos 12,6 voltios está bien."}</li>
          <li><strong>{"Al arrancar:"}</strong>{" la tensión puede caer un momento. Si baja claramente de 10 voltios, la batería está débil o descargada."}</li>
          <li><strong>{"Con el motor en marcha:"}</strong>{" suele haber entre 13,5 y 14,8 voltios. Los coches modernos la regulan y a ratos muestran menos. Si se queda siempre por debajo de 13, haz revisar el alternador."}</li>
        </ul>
        <h2>{"¿Batería o alternador?"}</h2>
        <p>{"Si el símbolo rojo de la batería se enciende en marcha, el alternador no carga. Apaga lo que no necesites y ve directo al taller. Si a la vez se endurece la dirección o sube la temperatura, para enseguida: puede haberse roto la correa auxiliar."}</p>
        <h2>{"Por qué perjudican los trayectos cortos"}</h2>
        <p>{"Arrancar gasta energía, y en pocos kilómetros no se recupera. Ayuda un trayecto largo por semana o un cargador de mantenimiento."}</p>
        <h2>{"Arrancar con pinzas sin riesgos"}</h2>
        <ul>
          <li>{"Cable rojo: primero al positivo de la batería descargada y luego al positivo de la cargada."}</li>
          <li>{"Cable negro: al negativo de la batería cargada y el otro extremo a un metal desnudo del motor del coche averiado."}</li>
          <li>{"Nada de chispas ni llamas cerca: las baterías pueden soltar gas explosivo."}</li>
          <li>{"No arranques con pinzas ni cargues nunca una batería congelada o dañada."}</li>
        </ul>
        <p>{"Los híbridos y los eléctricos tienen sus propias normas. Lee antes el manual."}</p>
        <h2>{"Al cambiarla"}</h2>
        <p>{"Mismo tipo, mismo tamaño y capacidad y corriente de arranque adecuadas. La tienda recoge la vieja. Si después queda algún testigo encendido, lee los "}<Link href="/es/blog/como-leer-codigos-fallo-obd2">{"códigos de avería"}</Link>{"."}</p>
      </ArticleLayoutV2>
    </>
  );
}
