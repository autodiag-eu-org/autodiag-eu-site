import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleES2_ConsumoAltoCombustibleCausas() {
  const faq: FaqItem[] = [
    { q: "¿Cuándo es realmente alto el consumo?", a: "Compáralo con tu propia media, no con el folleto. Si sube claramente durante varios depósitos, con los mismos trayectos y el mismo tiempo, merece la pena buscar." },
    { q: "¿Por qué gasta más en invierno?", a: "El motor tarda más en calentarse, el aire es más denso, y la calefacción, las luces y los neumáticos de invierno consumen energía. En trayectos cortos se nota mucho." },
    { q: "¿Qué valores OBD2 ayudan?", a: "La temperatura del refrigerante, la corrección de mezcla y la medida del aire de admisión. Con el motor caliente, la corrección suele estar cerca de cero. Si se mantiene por encima de más o menos el diez por ciento, la centralita está compensando algo." },
    { q: "¿Sirve cambiar el aceite?", a: "Poco. El aceite correcto ayuda, pero no explica un aumento repentino." },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="es"
        title={"El coche gasta mucho: encuentra la causa paso a paso"}
        date="2026-12-29"
        author="AutoDiag EU"
        readingTime={3}
        category={"Diagnóstico"}
      >
        <p>{"Detrás de un consumo alto suele haber algo sencillo. Ve de lo barato a lo caro. Así no cambias piezas a ciegas."}</p>
        <h2>{"Paso 1: medir bien"}</h2>
        <p>{"Llena el depósito, apunta los kilómetros, conduce con normalidad y vuelve a llenar. Litros divididos entre kilómetros y multiplicados por 100: ese es tu consumo. Hazlo tres veces. El ordenador de a bordo suele desviarse un poco."}</p>
        <h2>{"Paso 2: lo que no cuesta nada"}</h2>
        <ul>
          <li>{"Comprueba la presión de los neumáticos en frío. Con poca presión, cuesta más rodar."}</li>
          <li>{"Quita la baca o el cofre si van vacíos."}</li>
          <li>{"Saca el peso que no necesitas."}</li>
          <li>{"¿Haces más trayectos cortos, obras o atascos que antes? Eso también explica mucho."}</li>
          <li>{"Velocidad: a 130 km/h se gasta bastante más que a 110."}</li>
        </ul>
        <h2>{"Paso 3: un freno que roza"}</h2>
        <p>{"Si después de un trayecto sin frenadas fuertes una rueda está mucho más caliente que las demás, puede haber un freno agarrotado. Acerca solo la mano y no toques el disco. Un freno agarrotado necesita taller de inmediato."}</p>
        <h2>{"Paso 4: el motor no se calienta"}</h2>
        <p>{"Si la aguja de temperatura se queda baja en un viaje largo, el termostato suele estar atascado abierto. El motor funciona siempre como en frío y recibe más combustible. El código habitual es el "}<Link href="/es/codes/p0128">{"P0128"}</Link>{"."}</p>
        <h2>{"Paso 5: aire y mezcla"}</h2>
        <p>{"Un caudalímetro sucio, un manguito de admisión con grietas o una presión de combustible incorrecta alteran la mezcla. Los códigos típicos son el "}<Link href="/es/codes/p0171">{"P0171"}</Link>{", mezcla pobre, y el "}<Link href="/es/codes/p0172">{"P0172"}</Link>{", mezcla rica. Limpia el caudalímetro solo con el espray específico y no lo toques."}</p>
        <h2>{"Paso 6: sonda lambda y encendido"}</h2>
        <p>{"Una sonda lambda lenta regula peor. Bujías gastadas o bobinas averiadas provocan fallos de encendido: el combustible no se quema en el motor y castiga el catalizador. Si el testigo del motor parpadea, conduce con suavidad y ve directo al taller."}</p>
        <h2>{"Paso 7: diésel"}</h2>
        <p>{"Un filtro de partículas lleno aumenta la contrapresión, y las regeneraciones frecuentes gastan gasóleo. También pueden ser inyectores con fuga. El taller lo comprueba midiendo el retorno."}</p>
        <h2>{"Aviso de seguridad"}</h2>
        <p>{"Si huele a combustible o ves una mancha fresca debajo del coche, no arranques. En ese caso el coche no gasta más: pierde. Pide una grúa."}</p>
      </ArticleLayoutV2>
    </>
  );
}
