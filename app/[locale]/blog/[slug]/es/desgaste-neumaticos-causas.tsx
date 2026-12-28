import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleES2_DesgasteNeumaticosCausas() {
  const faq: FaqItem[] = [
    { q: "¿Cuánto dibujo debe tener un neumático?", a: "El mínimo legal es de 1,6 milímetros. En la práctica conviene cambiarlos antes, hacia los 3 milímetros, porque el agarre en mojado empeora mucho." },
    { q: "¿Por qué se gasta solo por dentro?", a: "Normalmente la alineación está mal o una rótula o un silentblock tiene holgura. Una medición lo confirma. Las piezas gastadas se cambian antes de alinear." },
    { q: "¿Qué significan las ondas en el dibujo?", a: "La rueda bota. Suelen ser los amortiguadores gastados y a veces falta de equilibrado. Poner neumáticos nuevos, por sí solo, no lo arregla." },
    { q: "¿Cuántos años puede tener un neumático?", a: "Para un turismo normal no hay un límite legal. Pero la goma envejece aunque no ruede. La fecha está en el código DOT: 2324 significa semana 23 de 2024. En neumáticos viejos, busca grietas." },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="es"
        title={"Neumáticos gastados por un lado: qué indica cada desgaste"}
        date="2026-12-29"
        author="AutoDiag EU"
        readingTime={3}
        category={"Revisión visual"}
      >
        <p>{"Un neumático cuenta cómo está la suspensión. Solo hay que mirar todo el dibujo, también la cara interior."}</p>
        <h2>{"Los cinco desgastes"}</h2>
        <ul>
          <li><strong>{"Más gastado en el centro:"}</strong>{" demasiada presión."}</li>
          <li><strong>{"Más gastado en los dos bordes:"}</strong>{" poca presión."}</li>
          <li><strong>{"Gastado solo por un lado:"}</strong>{" convergencia o caída mal, u holgura en la suspensión."}</li>
          <li><strong>{"Ondas o hundimientos:"}</strong>{" amortiguadores o falta de equilibrado."}</li>
          <li><strong>{"Diente de sierra, áspero en un sentido al pasar la mano:"}</strong>{" convergencia, presión o demasiado tiempo en la misma posición."}</li>
        </ul>
        <h2>{"Medir bien el dibujo"}</h2>
        <p>{"Un medidor de profundidad cuesta pocos euros. Mide en los surcos principales, por dentro, en el centro y por fuera, en varios puntos. Cuenta el valor más bajo. Como referencia, los pequeños tacos del fondo de los surcos marcan 1,6 milímetros."}</p>
        <p>{"Para ver los delanteros, gira el volante a tope. Detrás ayuda el móvil: mete la cámara en el paso de rueda y graba la cara interior."}</p>
        <h2>{"La presión"}</h2>
        <p>{"Compruébala una vez al mes con los neumáticos fríos. Los valores están en el marco de la puerta, en la tapa del depósito o en el manual, a menudo distintos para media carga y carga completa. Si una rueda pierde aire una y otra vez, busca un clavo, la válvula o la llanta."}</p>
        <h2>{"Cambiar de inmediato"}</h2>
        <ul>
          <li>{"Bultos en el flanco: el neumático puede reventar."}</li>
          <li>{"Hilos o alambres a la vista."}</li>
          <li>{"Cortes o grietas profundas."}</li>
          <li>{"Dibujo por debajo de 1,6 milímetros."}</li>
        </ul>
        <p>{"Con un bulto no salgas a la autopista: cambia la rueda."}</p>
        <h2>{"Primero la causa, después los neumáticos"}</h2>
        <p>{"Si el desgaste es de un solo lado, haz revisar rótulas, silentblocks y amortiguadores, y alinea después. Si no, los nuevos durarán poco. Lo mismo tras un golpe fuerte contra un bordillo."}</p>
        <h2>{"Neumáticos e ITV"}</h2>
        <p>{"Con poco dibujo o con daños, el coche no pasa. Míralos unas semanas antes. Todo lo demás: "}<Link href="/es/blog/preparar-itv-2026">{"preparar la ITV"}</Link>{"."}</p>
      </ArticleLayoutV2>
    </>
  );
}
