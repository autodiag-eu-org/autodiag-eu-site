import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleES2_DesgastePastillasDiscosFreno() {
  const faq: FaqItem[] = [
    { q: "¿Con qué grosor hay que cambiar las pastillas?", a: "Manda el dato del fabricante. Muchos talleres recomiendan cambiarlas cuando quedan unos tres milímetros de material, sin contar la placa metálica. No esperes a que roce metal con metal." },
    { q: "Los frenos chirrían. ¿Es peligroso?", a: "No siempre. Por la mañana o después de llover suele ser solo óxido superficial. Si continúa, las pastillas pueden estar gastadas. Si raspa o cruje, ve directo al taller." },
    { q: "¿Hay que cambiar siempre los discos?", a: "No. Depende del grosor y del estado. El grosor mínimo suele estar marcado en el disco. Pastillas y discos se cambian siempre por ejes, es decir, izquierda y derecha a la vez." },
    { q: "¿Por qué vibra el volante al frenar?", a: "A menudo el disco tiene un grosor irregular o está alabeado. También puede ser un rodamiento, una rótula o una llanta mal asentada. Haz que lo revisen." },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="es"
        title={"Pastillas y discos de freno: reconoce el desgaste"}
        date="2026-12-29"
        author="AutoDiag EU"
        readingTime={3}
        category={"Revisión visual"}
      >
        <p>{"Con los frenos no hay medias tintas. Mirar a través de la llanta no sustituye a una revisión con la rueda desmontada, pero suele avisar a tiempo."}</p>
        <h2>{"Mirar a través de la llanta"}</h2>
        <p>{"Aparca en llano, pon el freno de mano, gira el volante e ilumina entre los radios. Verás la pinza, el disco y, en medio, la pastilla sobre su placa metálica. Cuenta solo la pastilla, no la placa."}</p>
        <p>{"Casi siempre ves solo la pastilla "}<strong>{"exterior"}</strong>{". La interior puede estar más gastada. Por eso la medida segura se hace en el taller, por ejemplo al cambiar las ruedas. No toques los discos después de conducir: queman."}</p>
        <h2>{"Qué dice el disco"}</h2>
        <ul>
          <li><strong>{"Óxido ligero tras la lluvia:"}</strong>{" normal, desaparece con unas frenadas."}</li>
          <li><strong>{"Surcos profundos:"}</strong>{" la pastilla ha durado demasiado."}</li>
          <li><strong>{"Reborde marcado en el canto:"}</strong>{" el disco está gastado, hay que medirlo."}</li>
          <li><strong>{"Manchas azules:"}</strong>{" exceso de calor, por ejemplo por una pinza agarrotada."}</li>
          <li><strong>{"Grietas:"}</strong>{" cambiarlo de inmediato."}</li>
        </ul>
        <h2>{"Avisos al conducir"}</h2>
        <ul>
          <li>{"El pedal está blando o se hunde: "}<strong>{"para y no sigas"}</strong>{"."}</li>
          <li>{"Testigo rojo de freno: para. Si el freno de mano está quitado, puede faltar líquido."}</li>
          <li>{"El coche se va hacia un lado al frenar."}</li>
          <li>{"Ruido de metal al rozar."}</li>
          <li>{"Una rueda está mucho más caliente que las demás o huele a quemado: el freno está agarrotado."}</li>
        </ul>
        <h2>{"Por qué un lado se gasta antes"}</h2>
        <p>{"La pinza o sus guías se atascan, o un latiguillo está obstruido por dentro. En ese caso, unas pastillas nuevas duran poco."}</p>
        <h2>{"No olvides el líquido de frenos"}</h2>
        <p>{"Con el tiempo absorbe agua y hierve antes. El fabricante marca un intervalo de cambio, a menudo cada dos años. Si baja el nivel, las pastillas están gastadas o hay una fuga. Con una "}<Link href="/es/blog/color-fluido-fuga-coche">{"mancha junto a la rueda"}</Link>{", no conduzcas."}</p>
        <h2>{"Después del cambio"}</h2>
        <p>{"Antes de salir, pisa el pedal varias veces hasta que esté firme. Frena con suavidad los primeros kilómetros para que pastillas y discos se adapten. Los frenos son trabajo para manos expertas."}</p>
        <h2>{"Eléctricos e híbridos"}</h2>
        <p>{"Suelen frenar con el motor. Las pastillas duran más, pero los discos se oxidan antes. Unas frenadas firmes en una vía despejada los mantienen limpios."}</p>
      </ArticleLayoutV2>
    </>
  );
}
