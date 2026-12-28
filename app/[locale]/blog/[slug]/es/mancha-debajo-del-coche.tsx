import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleES2_ManchaDebajoDelCoche() {
  const faq: FaqItem[] = [
    { q: "¿Con qué líquido no debo conducir bajo ningún concepto?", a: "Con el de frenos y con el combustible. El líquido de frenos es transparente o amarillento, tiene tacto aceitoso y suele aparecer junto a una rueda o bajo el pedal. Si huele a combustible, no arranques y mantén distancia." },
    { q: "Hay agua clara debajo del coche. ¿Es grave?", a: "Normalmente no. Después de usar el aire acondicionado gotea agua de condensación. Es clara, no huele y al tacto es agua, no aceite." },
    { q: "Solo es una gota de aceite al día. ¿Qué hago?", a: "Comprueba el nivel cada semana y pide cita en el taller. Si la mancha crece o se enciende un testigo, no esperes más." },
    { q: "La mancha ha desaparecido. ¿Ya está arreglado?", a: "No necesariamente. Puede que el depósito esté vacío. Comprueba siempre también el nivel." },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="es"
        title={"Mancha debajo del coche: ¿qué gotea y puedo seguir conduciendo?"}
        date="2026-12-29"
        author="AutoDiag EU"
        readingTime={3}
        category={"Revisión visual"}
      >
        <p>{"Una mancha en el garaje responde a tres preguntas: qué gotea, dónde y a qué ritmo. Solo necesitas un cartón claro y un poco de paciencia."}</p>
        <h2>{"La prueba del cartón"}</h2>
        <ul>
          <li>{"Aparca en llano y en seco, y apaga el motor."}</li>
          <li>{"Pon un cartón grande y claro bajo el motor y el cambio."}</li>
          <li>{"Déjalo toda la noche y marca qué lado queda delante."}</li>
          <li>{"Por la mañana, mira el color, el lugar y el tamaño, y haz una foto."}</li>
          <li>{"Repítelo a la semana y compara."}</li>
        </ul>
        <p>{"No te metas nunca debajo de un coche sujeto solo por el gato."}</p>
        <h2>{"¿Qué puede ser?"}</h2>
        <ul>
          <li><strong>{"Marrón o negro, grasiento:"}</strong>{" aceite de motor, casi siempre bajo el motor."}</li>
          <li><strong>{"Verde, azul, rosa, naranja o amarillo, muy líquido, olor dulzón:"}</strong>{" refrigerante. Es tóxico, también para las mascotas. Límpialo."}</li>
          <li><strong>{"Rojizo y aceitoso:"}</strong>{" a menudo aceite del cambio o de la dirección."}</li>
          <li><strong>{"Transparente o amarillento, aceitoso, junto a una rueda:"}</strong>{" líquido de frenos. No conduzcas."}</li>
          <li><strong>{"Huele a gasolina o gasóleo:"}</strong>{" combustible. No arranques."}</li>
          <li><strong>{"Cristales blancos:"}</strong>{" AdBlue seco, en un diésel."}</li>
          <li><strong>{"Claro como el agua:"}</strong>{" condensación del aire acondicionado."}</li>
        </ul>
        <p>{"Los colores no están normalizados. Más detalles: "}<Link href="/es/blog/color-fluido-fuga-coche">{"qué dice el color del líquido"}</Link>{"."}</p>
        <h2>{"¿Cuánta prisa corre?"}</h2>
        <ul>
          <li><strong>{"Déjalo parado ya:"}</strong>{" líquido de frenos, combustible o un charco grande de lo que sea."}</li>
          <li><strong>{"Al taller hoy mismo:"}</strong>{" falta refrigerante a simple vista, o el aceite deja una mancha nueva en pocas horas."}</li>
          <li><strong>{"En los próximos días:"}</strong>{" gotas sueltas y el nivel no baja."}</li>
          <li><strong>{"Vigilar:"}</strong>{" una zona húmeda que no gotea."}</li>
        </ul>
        <h2>{"Refrigerante: cuidado, quema"}</h2>
        <p>{"No abras el depósito con el motor caliente: está a presión y puede escaldarte. Si la temperatura llega a la zona roja, para y apaga el motor."}</p>
        <h2>{"Lo que querrá saber el taller"}</h2>
        <p>{"Enseña la foto del cartón, di cuánto tiempo estuvo parado el coche y cuánto líquido has añadido. Encontrarán antes la fuga."}</p>
      </ArticleLayoutV2>
    </>
  );
}
