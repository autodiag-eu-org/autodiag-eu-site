import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleES2_NumeroBastidorVinLeer() {
  const faq: FaqItem[] = [
    { q: "¿Dónde está el número de bastidor?", a: "En el permiso de circulación, casilla E, y en la ficha técnica. En el coche, a menudo tras el parabrisas en el lado del conductor, en la placa del fabricante, en el marco de la puerta o en el motor, y grabado en la carrocería." },
    { q: "¿El número contiene el historial del coche?", a: "No. Identifica el coche, no su pasado. Los kilómetros, las ITV y las cargas se consultan en la DGT." },
    { q: "¿Es peligroso dar el número?", a: "Lo necesitan el fabricante o el taller para atenderte. No lo publiques junto a tu nombre y dirección, por ejemplo en un anuncio." },
    { q: "¿Y si no coincide con los papeles?", a: "No compres. Puede ser un coche robado o manipulado. Si tienes dudas, consulta a la DGT o a la policía." },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="es"
        title={"Número de bastidor (VIN): dónde está y qué dice"}
        date="2026-12-29"
        author="AutoDiag EU"
        readingTime={3}
        category={"Compra de ocasión"}
      >
        <p>{"El número de bastidor, VIN en inglés, tiene 17 caracteres. No lleva las letras I, O ni Q, para no confundirlas con el 1 y el 0."}</p>
        <h2>{"Cómo está formado"}</h2>
        <ul>
          <li><strong>{"Caracteres 1 a 3:"}</strong>{" fabricante y región. VSS corresponde a Seat, VF1 a Renault, WVW a Volkswagen."}</li>
          <li><strong>{"Caracteres 4 a 9:"}</strong>{" modelo y versión. Cada fabricante los usa a su manera y algunos rellenan huecos con la letra Z."}</li>
          <li><strong>{"Caracteres 10 a 17:"}</strong>{" entre otros datos, la fábrica y el número de serie."}</li>
        </ul>
        <p>{"En muchas marcas, el décimo carácter indica el año del modelo. En Europa no es obligatorio. Para la edad del coche, fíate de los papeles."}</p>
        <h2>{"Antes de comprar de ocasión"}</h2>
        <ul>
          <li>{"Compara el número de la carrocería, el del parabrisas y el de los papeles."}</li>
          <li>{"Desconfía de rayas, remaches nuevos o zonas repintadas."}</li>
          <li>{"Pide el informe de la DGT con la matrícula o el bastidor. El reducido es gratuito y avisa de incidencias que impidan la transferencia; el completo incluye historial de ITV, kilómetros, titulares y cargas."}</li>
          <li>{"Pregunta al fabricante si hay llamadas a revisión pendientes."}</li>
        </ul>
        <p>{"Ningún historial es completo. Un golpe que nadie declaró no aparece en ninguna base de datos. Sigue con la "}<Link href="/es/blog/comprar-coche-segunda-mano-lista">{"lista para comprar de segunda mano"}</Link>{"."}</p>
        <h2>{"Pedir bien los recambios"}</h2>
        <p>{"Un mismo modelo puede llevar varios frenos, filtros o sensores. Con el bastidor, la tienda encuentra la pieza exacta. Tenlo a mano en cada pedido."}</p>
        <h2>{"El número en AutoDiag EU"}</h2>
        <p>{"En la beta escribes tú el número de bastidor. La app reconoce la marca y, si es posible, el modelo y el año. Muchos coches también lo dan por la toma OBD2; los antiguos, a menudo no. La app no ofrece el historial del vehículo."}</p>
      </ArticleLayoutV2>
    </>
  );
}
