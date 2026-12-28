import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleES2_PrepararItvDiesel() {
  const faq: FaqItem[] = [
    { q: "¿Cuál es el límite de opacidad de un diésel en la ITV?", a: "Manda el valor que figura en la placa o etiqueta del fabricante. Si no lo hay, se aplican los límites generales: 0,7 m-1 para los Euro 6; 1,5 m-1 para los matriculados desde el 1 de julio de 2008; y para los anteriores, 2,5 m-1 si el motor es atmosférico o 3 m-1 si lleva turbo." },
    { q: "¿Paso la ITV con el testigo del motor encendido?", a: "Cuenta con que no. Un testigo de motor encendido es un defecto grave. Repara la causa antes de ir. Borrar el código sin reparar no sirve: las pruebas internas del coche quedan sin completar y el testigo suele volver." },
    { q: "¿Cuánto tiempo tengo para la segunda inspección?", a: "Dos meses como máximo si el resultado es desfavorable. En ese tiempo solo puedes usar el coche para ir al taller y volver a la ITV." },
    { q: "¿Sirve de algo hacer autopista antes de la ITV?", a: "A menudo sí, si el coche solo hace trayectos cortos: el motor se calienta de verdad y el filtro de partículas puede quemar el hollín. Un filtro roto o vaciado no se arregla conduciendo." },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="es"
        title={"Preparar la ITV de un coche diésel: qué se mide y qué revisar antes"}
        date="2026-12-29"
        author="AutoDiag EU"
        readingTime={4}
        category={"Guía ITV"}
      >
        <p>{"La prueba de humos preocupa a muchos conductores de diésel. Casi siempre hay señales antes: un testigo, falta de fuerza, humo negro al acelerar. Si lo revisas dos semanas antes, todavía tienes tiempo de pasar por el taller."}</p>
        <h2>{"Cómo se hace la prueba"}</h2>
        <p>{"Con el motor caliente, el inspector acelera varias veces en punto muerto mientras un opacímetro mide lo oscuro que sale el humo. En los coches recientes también se conecta a la toma OBD y comprueba si hay averías de emisiones guardadas."}</p>
        <h2>{"Humo negro: de dónde viene"}</h2>
        <p>{"El humo negro indica que falta aire o sobra gasóleo. Las causas más habituales son un filtro de aire sucio, un manguito del turbo con fuga, una válvula EGR atascada o inyectores gastados. Empieza por lo sencillo: el filtro de aire y los manguitos se revisan a simple vista."}</p>
        <h2>{"Dos semanas antes: la lista"}</h2>
        <ul>
          <li>{"Lee los códigos de avería y repara la causa. Después conduce unos días con normalidad para que el coche repita sus pruebas internas."}</li>
          <li>{"Haz un trayecto largo a ritmo constante si el coche se mueve sobre todo por ciudad."}</li>
          <li>{"Rellena el AdBlue si tu coche lo usa y no ignores los avisos del cuadro."}</li>
          <li>{"Comprueba el nivel de aceite. En un diésel, un nivel que sube puede ser gasóleo mezclado con el aceite."}</li>
          <li>{"Mira debajo del coche: manchas de aceite, soportes sueltos, hollín en el escape."}</li>
          <li>{"Revisa luces, neumáticos y limpiaparabrisas. Son cinco minutos."}</li>
        </ul>
        <p>{"El día de la ITV, llega con el motor caliente. Un recorrido de dos kilómetros en frío juega en tu contra."}</p>
        <h2>{"El filtro de partículas"}</h2>
        <p>{"El filtro retiene el hollín y lo quema cuando el escape alcanza suficiente temperatura. Con trayectos cortos no lo consigue y se va llenando. Avisa con un testigo, pérdida de fuerza y más consumo. Quitarlo es ilegal y supone suspender."}</p>
        <h2>{"AdBlue: no lo dejes para luego"}</h2>
        <p>{"Los diésel con catalizador SCR inyectan AdBlue para reducir los óxidos de nitrógeno. Si algo falla, el cuadro suele mostrar los kilómetros que quedan. Cuando llegan a cero, el motor ya no arranca después de pararlo. Suele ser el sensor de NOx, la dosificación, la bomba o AdBlue cristalizado. Pide que lean la avería antes de cambiar piezas."}</p>
        <h2>{"Fugas de escape"}</h2>
        <p>{"Un soplido, un tictac al ritmo del motor o restos de hollín en una unión delatan una fuga. Altera la medición y puede meter gases en el habitáculo. Repárala antes de la inspección."}</p>
        <h2>{"Si el resultado es desfavorable"}</h2>
        <p>{"El informe indica el defecto exacto. Aclara primero la causa: un filtro lleno a veces se puede limpiar, uno roto no. Tienes más consejos en la guía general para "}<Link href="/es/blog/preparar-itv-2026">{"preparar la ITV"}</Link>{" y en la página del "}<Link href="/es/codes/p0420">{"código P0420"}</Link>{"."}</p>
      </ArticleLayoutV2>
    </>
  );
}
