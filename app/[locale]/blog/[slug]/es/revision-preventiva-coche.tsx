import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleES2_RevisionPreventivaCoche() {
  const faq: FaqItem[] = [
    { q: "¿Merece la pena revisarlo todos los meses?", a: "Sí, porque son pocos minutos. Muchos daños avanzan durante semanas. Quien mira con regularidad nota el cambio." },
    { q: "Si hay varias cosas pendientes, ¿qué reparo primero?", a: "Primero lo que afecta a la seguridad: frenos, dirección, neumáticos, luces. Después lo que puede romper otras piezas: pérdida de aceite, sobrecalentamiento, fallos de encendido. El confort y la estética, al final." },
    { q: "¿Puedo vigilar algo en vez de repararlo ya?", a: "Un ligero sudor de aceite o un ruido leve que no afecte a la seguridad: sí, si de verdad lo vigilas y lo apuntas. Líquido de frenos, olor a combustible o un testigo rojo: no." },
    { q: "¿Basta con leer los códigos?", a: "No. Un neumático gastado, una goma agrietada o un amortiguador con fuga no generan ningún código. Leer y mirar se complementan." },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="es"
        title={"Revisar el coche a tiempo: detecta lo pequeño antes de que salga caro"}
        date="2026-12-29"
        author="AutoDiag EU"
        readingTime={3}
        category={"Prevención"}
      >
        <p>{"Las facturas grandes suelen empezar siendo pequeñas. Falla una pieza barata, nadie se da cuenta y arrastra a una cara. Prevenir es cortar esa cadena a tiempo."}</p>
        <h2>{"Cinco cadenas típicas"}</h2>
        <ul>
          <li><strong>{"Sonda lambda y catalizador:"}</strong>{" una regulación averiada hace que el motor funcione mal. Si dura mucho, sufre el catalizador."}</li>
          <li><strong>{"Bujía y catalizador:"}</strong>{" los fallos de encendido envían combustible sin quemar al escape."}</li>
          <li><strong>{"Amortiguador y neumático:"}</strong>{" un amortiguador cansado deja botar la rueda y el dibujo se gasta a ondas."}</li>
          <li><strong>{"Pastillas y discos:"}</strong>{" cuando la pastilla llega al metal, destroza el disco."}</li>
          <li><strong>{"Fuga pequeña y motor:"}</strong>{" sin refrigerante o sin aceite, el motor se calienta o se gripa."}</li>
        </ul>
        <h2>{"La rutina: diez minutos al mes"}</h2>
        <ul>
          <li>{"Mira aceite y refrigerante con el motor frío."}</li>
          <li>{"Mira debajo del coche: ¿hay manchas nuevas?"}</li>
          <li>{"Comprueba presión y dibujo en las cuatro ruedas."}</li>
          <li>{"Enciende todas las luces una vez."}</li>
          <li>{"Lee los códigos y compáralos con la última vez."}</li>
          <li>{"Presta atención a ruidos nuevos al arrancar en frío."}</li>
        </ul>
        <p>{"Lo tienes con más detalle en la "}<Link href="/es/blog/revision-visual-coche-5-puntos">{"revisión visual en cinco puntos"}</Link>{"."}</p>
        <h2>{"Apúntalo"}</h2>
        <p>{"Fecha, kilómetros, lo que has notado y lo que se ha hecho. Basta una libreta. Ayuda mucho al buscar una avería y da confianza cuando vendes el coche."}</p>
        <h2>{"El plan de mantenimiento manda"}</h2>
        <p>{"Hay piezas que no avisan, como la correa de distribución. Ahí solo cuenta el intervalo del fabricante, en kilómetros y en años. El líquido de frenos también envejece con el tiempo."}</p>
        <h2>{"Qué hace la app"}</h2>
        <p>{"AutoDiag EU está en beta cerrada. La app lee los códigos y las medidas del motor con un adaptador OBD2 y los explica. Neumáticos, fugas y ruidos los revisas tú."}</p>
      </ArticleLayoutV2>
    </>
  );
}
