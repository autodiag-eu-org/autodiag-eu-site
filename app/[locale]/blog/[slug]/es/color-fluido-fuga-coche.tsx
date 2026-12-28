import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleES2_ColorFluidoFugaCoche() {
  const faq: FaqItem[] = [
    { q: "¿Puedo fiarme del color?", a: "Solo como pista. Los colores no están normalizados y los líquidos usados se oscurecen. Es más seguro cuando coinciden color, olor, tacto y lugar, y además un depósito está más vacío." },
    { q: "¿Cuál es el líquido más peligroso?", a: "El de frenos, porque puedes quedarte sin freno, y el combustible, porque puede arder. En los dos casos, deja el coche parado." },
    { q: "Mi refrigerante está marrón. ¿Qué significa?", a: "Es viejo, está sucio o le entra aceite. Si ves una crema clara, puede fallar la junta de culata. Haz que lo revisen pronto y no vayas lejos." },
    { q: "¿Puedo mezclar refrigerantes distintos?", a: "Mejor no. Algunos no son compatibles. Lo que cuenta es la especificación del manual, no el color." },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="es"
        title={"Fuga en el coche: qué dicen el color, el olor y el lugar"}
        date="2026-12-29"
        author="AutoDiag EU"
        readingTime={3}
        category={"Revisión visual"}
      >
        <p>{"Cada líquido tiene su sitio en el coche. Con un trapo blanco, el olfato a cierta distancia y una mirada al lugar, enseguida acotas qué falta."}</p>
        <h2>{"Aceite de motor"}</h2>
        <p>{"Nuevo es color miel; usado, marrón o negro. Es grasiento y a menudo huele un poco a quemado. La mancha suele estar bajo el motor. Los puntos habituales son la junta de la tapa de balancines, el cárter, el filtro y el tapón de vaciado."}</p>
        <p>{"Si gotea sobre el escape caliente, huele y echa humo. No lo dejes: hay riesgo de incendio."}</p>
        <h2>{"Refrigerante"}</h2>
        <p>{"Verde, azul, amarillo, naranja, rosa o violeta, según el fabricante. Es muy líquido, huele dulzón y suele dejar un cerco de color. Los puntos típicos son el radiador, los manguitos y la bomba de agua."}</p>
        <p>{"El refrigerante es "}<strong>{"tóxico"}</strong>{". Los animales lo lamen por su sabor dulce. Límpialo enseguida."}</p>
        <h2>{"Líquido de frenos"}</h2>
        <p>{"Nuevo es casi transparente o amarillo claro; viejo, ámbar o marrón. Es fluido, pero de tacto aceitoso, y ataca la pintura. Aparece en la cara interior de una rueda, bajo la bomba de freno o en la zona de los pedales. "}<strong>{"No sigas conduciendo"}</strong>{", aunque el pedal parezca normal."}</p>
        <h2>{"Aceite del cambio y de la dirección"}</h2>
        <p>{"Muchos aceites de cambio automático y de dirección son rojos, pero los hay amarillos o verdes. Con el tiempo se vuelven marrones. Si el del cambio huele a quemado, ha pasado demasiado calor. Una dirección dura o que gime al girar apunta a la dirección asistida."}</p>
        <h2>{"Combustible"}</h2>
        <p>{"La gasolina se evapora rápido y huele mucho. El gasóleo queda como mancha aceitosa. No arranques, no fumes, no acciones interruptores cerca y llama a la asistencia."}</p>
        <h2>{"AdBlue, limpiaparabrisas y condensación"}</h2>
        <p>{"El AdBlue es transparente y al secarse deja cristales blancos. El líquido limpiaparabrisas suele ser azul y huele a detergente. El agua clara viene casi siempre del aire acondicionado y no tiene importancia."}</p>
        <h2>{"Tres preguntas para terminar"}</h2>
        <ul>
          <li>{"¿Qué depósito tiene menos que antes?"}</li>
          <li>{"¿Dónde está exactamente la mancha: rueda, motor, centro, delante?"}</li>
          <li>{"¿Sale después de cada trayecto o solo tras mucho tiempo parado?"}</li>
        </ul>
        <p>{"Con esas respuestas, el taller encuentra antes la fuga. Así se hace la "}<Link href="/es/blog/mancha-debajo-del-coche">{"prueba del cartón"}</Link>{"."}</p>
      </ArticleLayoutV2>
    </>
  );
}
