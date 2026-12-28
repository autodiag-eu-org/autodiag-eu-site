import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleES2_CatalizadorObstruidoSintomas() {
  const faq: FaqItem[] = [
    { q: "¿Qué diferencia hay entre obstruido y poco eficaz?", a: "Un catalizador poco eficaz ya no limpia bien los gases. Lo suele avisar el código P0420 y el coche anda con normalidad. Uno obstruido no deja salir los gases: el motor pierde fuerza. Puede dar un código o no darlo." },
    { q: "¿Puedo seguir circulando con el catalizador obstruido?", a: "Mejor no. Puede calentarse mucho y prender hierba seca bajo el coche. Ve directo al taller o pide una grúa si apenas tiene fuerza." },
    { q: "¿Se puede limpiar?", a: "Los depósitos ligeros a veces desaparecen cuando se corrige la causa y el coche circula un buen rato en caliente. Si el núcleo cerámico está fundido o roto, hay que cambiarlo." },
    { q: "¿Puedo sustituirlo por un tubo?", a: "No. Es ilegal y el coche no pasa la ITV." },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="es"
        title={"Catalizador obstruido: síntomas, comprobación y causas"}
        date="2026-12-29"
        author="AutoDiag EU"
        readingTime={3}
        category={"Diagnóstico"}
      >
        <p>{"El catalizador casi nunca es el verdadero culpable. Normalmente lo ha destruido otra cosa. Si cambias solo la pieza, pagarás dos veces."}</p>
        <h2>{"Señales típicas"}</h2>
        <ul>
          <li>{"El motor no tira, sobre todo cuesta arriba o en autopista."}</li>
          <li>{"Las revoluciones no pasan de cierto punto."}</li>
          <li>{"Mucho calor u olor a quemado bajo el suelo."}</li>
          <li>{"Olor a huevo podrido."}</li>
          <li>{"Traqueteo bajo el coche: el núcleo cerámico está suelto."}</li>
          <li>{"Sube el consumo y el motor se cala al ralentí."}</li>
        </ul>
        <p>{"Una sola señal no demuestra nada. Un turbo atascado o un filtro de combustible sucio se notan de forma parecida."}</p>
        <h2>{"Cómo lo comprueba el taller"}</h2>
        <p>{"La prueba segura es medir la contrapresión de los gases antes del catalizador, por ejemplo en el hueco de la sonda lambda, y compararla con el dato del fabricante. Con una cámara endoscópica se suele ver si el núcleo está roto."}</p>
        <h2>{"Qué lo destruye"}</h2>
        <ul>
          <li>{"Fallos de encendido: el combustible sin quemar arde dentro del catalizador. Suele ir con el "}<Link href="/es/codes/p0300">{"P0300"}</Link>{"."}</li>
          <li>{"Mezcla demasiado rica, por ejemplo por un inyector con fuga."}</li>
          <li>{"Consumo de aceite o refrigerante en el escape: envenenan el recubrimiento."}</li>
          <li>{"Golpes por debajo o un choque de frío."}</li>
        </ul>
        <p>{"Hay que corregir estas causas "}<strong>{"antes"}</strong>{" de montar el catalizador nuevo."}</p>
        <h2>{"La pieza adecuada"}</h2>
        <p>{"Comprueba que esté homologada para tu motor. Las muy baratas suelen llevar poco metal precioso y el código "}<Link href="/es/codes/p0420">{"P0420"}</Link>{" vuelve pronto. Guarda los papeles para la ITV. Sobre los precios: "}<Link href="/es/blog/coste-reparacion-catalizador-p0420">{"coste de reparar el catalizador"}</Link>{"."}</p>
        <h2>{"Diésel: a menudo es el filtro de partículas"}</h2>
        <p>{"En un diésel se obstruye antes el filtro de partículas. Las señales se parecen, la solución no: puede limpiarse solo en un trayecto largo o regenerarse en el taller. Mira "}<Link href="/es/blog/preparar-itv-diesel">{"preparar la ITV diésel"}</Link>{"."}</p>
        <h2>{"Para que dure"}</h2>
        <p>{"Cambia las bujías a tiempo, no ignores nunca un testigo de motor que parpadea, aclara el consumo de aceite y haz de vez en cuando un trayecto con el motor bien caliente."}</p>
      </ArticleLayoutV2>
    </>
  );
}
