import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleES2_RevisionVisualCoche5Puntos() {
  const faq: FaqItem[] = [
    { q: "¿Cada cuánto debo revisar así el coche?", a: "Para la mayoría basta con una vez al mes. Hazla además antes de un viaje largo y antes de la ITV." },
    { q: "¿Necesito herramientas?", a: "No. Con una linterna, un trapo y un manómetro es suficiente. Un medidor de dibujo, que cuesta pocos euros, resulta práctico." },
    { q: "¿Sustituye al mantenimiento?", a: "No. Solo ves lo que está a la vista. Frenos, suspensión y motor van al taller según el plan del fabricante." },
    { q: "¿Qué no puede esperar?", a: "Líquido de frenos debajo del coche, un pedal de freno blando, olor a combustible, un bulto en un neumático o un testigo rojo. En esos casos, no sigas circulando." },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="es"
        title={"Revisión visual en cinco puntos: diez minutos al mes"}
        date="2026-12-29"
        author="AutoDiag EU"
        readingTime={3}
        category={"Prevención"}
      >
        <p>{"Haz siempre la vuelta en el mismo orden, con luz de día, en llano y con el motor frío. Así no olvidas nada y notas los cambios."}</p>
        <h2>{"1. El suelo bajo el coche"}</h2>
        <p>{"Mira dónde ha pasado la noche el coche. ¿Hay una mancha nueva? Fíjate en el color y el lugar. Qué puede ser: "}<Link href="/es/blog/mancha-debajo-del-coche">{"mancha debajo del coche"}</Link>{"."}</p>
        <h2>{"2. Los neumáticos"}</h2>
        <p>{"Mide la presión en frío, mira el dibujo por dentro y por fuera y busca bultos y cortes en los flancos. Un desgaste desigual siempre tiene un motivo: "}<Link href="/es/blog/desgaste-neumaticos-causas">{"entender el desgaste"}</Link>{"."}</p>
        <h2>{"3. Los frenos"}</h2>
        <p>{"Ilumina a través de la llanta: la pastilla es la capa entre el soporte metálico y el disco. Si mide menos de unos tres milímetros o ves surcos profundos en el disco, pide cita. Un poco de óxido después de llover es normal. Más: "}<Link href="/es/blog/desgaste-pastillas-discos-freno">{"pastillas y discos"}</Link>{"."}</p>
        <h2>{"4. El motor"}</h2>
        <ul>
          <li><strong>{"Aceite:"}</strong>{" entre mínimo y máximo en la varilla."}</li>
          <li><strong>{"Refrigerante:"}</strong>{" entre las marcas del depósito. No lo abras nunca en caliente."}</li>
          <li><strong>{"Líquido de frenos:"}</strong>{" si baja, las pastillas están gastadas o hay una fuga. No rellenes sin más: haz que lo revisen."}</li>
          <li><strong>{"Limpiaparabrisas:"}</strong>{" en invierno, con anticongelante."}</li>
          <li><strong>{"Correas y manguitos:"}</strong>{" grietas, hilos sueltos, zonas húmedas."}</li>
        </ul>
        <p>{"Aparta los dedos y la ropa del ventilador: puede ponerse en marcha con el motor apagado."}</p>
        <h2>{"5. Luces y visibilidad"}</h2>
        <p>{"Enciende cruce, carretera, intermitentes, freno, marcha atrás, antiniebla trasera y matrícula. Si estás solo, comprueba las de freno dando marcha atrás frente a una pared. Mira también las escobillas y los impactos en el parabrisas."}</p>
        <h2>{"Para terminar: los testigos"}</h2>
        <p>{"Da el contacto: se encienden todos un momento. Arranca: todos deben apagarse. Si queda alguno, lee los "}<Link href="/es/blog/leer-codigos-obd2-con-movil">{"códigos de avería"}</Link>{" y busca la causa."}</p>
        <h2>{"Apunta el resultado"}</h2>
        <p>{"Fecha, kilómetros y lo que te haya llamado la atención. A los tres meses verás qué cambia."}</p>
      </ArticleLayoutV2>
    </>
  );
}
