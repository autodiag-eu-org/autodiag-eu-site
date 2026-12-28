import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleES2_ComprarCocheSegundaManoLista() {
  const faq: FaqItem[] = [
    { q: "¿Qué es lo más importante antes de comprar?", a: "El arranque en frío y los papeles. Pide al vendedor que no arranque el motor antes de tu visita. Muchos ruidos y humos solo aparecen en frío." },
    { q: "¿Cómo sé si acaban de borrar los códigos de avería?", a: "Por las pruebas internas del motor, los monitores. Tras un borrado quedan sin completar y tardan varios trayectos en terminar. Si hay muchas pendientes, pregunta el motivo: desconectar la batería también las reinicia." },
    { q: "¿Cómo compruebo los kilómetros?", a: "Pide a la DGT el informe completo del vehículo: incluye el historial de ITV y los kilómetros anotados. Compáralo con el libro de mantenimiento y las facturas. Las cifras tienen que subir con el tiempo." },
    { q: "¿Merece la pena que lo revise un taller?", a: "Sí, sobre todo si el coche es caro o algo no te encaja. En el elevador, un profesional ve óxido, fugas y golpes que en la calle no se ven. Si el vendedor se niega, ya tienes una respuesta." },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="es"
        title={"Comprar un coche de segunda mano: la lista para la visita"}
        date="2026-12-29"
        author="AutoDiag EU"
        readingTime={3}
        category={"Compra de ocasión"}
      >
        <p>{"Unas buenas fotos dicen poco. Con un orden fijo necesitas alrededor de una hora y no se te olvida nada."}</p>
        <h2>{"Antes de ir"}</h2>
        <p>{"Pregunta por la última ITV, el número de titulares, si ha tenido golpes y cuándo se hizo la distribución. Pide el "}<Link href="/es/blog/numero-bastidor-vin-leer">{"número de bastidor"}</Link>{". El informe reducido de la DGT es gratuito y dice si hay alguna incidencia que impida transferir el coche o circular; el completo añade cargas, titulares, ITV y kilómetros."}</p>
        <h2>{"Carrocería a la luz del día"}</h2>
        <p>{"Tonos distintos, separaciones desiguales entre piezas o restos de pintura en las gomas indican una reparación. No es motivo para descartarlo, pero debe constar en el contrato. Busca óxido en los bajos, los pasos de rueda y la parte inferior de las puertas. Si huele a humedad, levanta las alfombrillas."}</p>
        <h2>{"Neumáticos y frenos"}</h2>
        <p>{"Cuatro neumáticos iguales y con desgaste parejo son buena señal. Si se gastan por un lado, sospecha de la suspensión o de la alineación. Las cuatro cifras del código DOT indican la semana y el año de fabricación."}</p>
        <h2>{"El arranque en frío"}</h2>
        <p>{"Escucha y mira con atención los primeros 30 segundos. Un traqueteo que no se va, humo azul o un ralentí irregular piden explicación. El vapor blanco en un día frío es normal si desaparece pronto. Al dar el contacto deben encenderse todos los testigos un momento: si uno no lo hace, puede estar anulado."}</p>
        <h2>{"Leer los códigos"}</h2>
        <p>{"Con un adaptador OBD2 ves los códigos guardados y pendientes, las pruebas internas y valores como la corrección de mezcla. En muchos coches, el airbag, el ABS y la electrónica de confort no se leen con aparatos sencillos. Cómo hacerlo: "}<Link href="/es/blog/leer-codigos-obd2-con-movil">{"leer códigos OBD2 con el móvil"}</Link>{"."}</p>
        <h2>{"La prueba en carretera"}</h2>
        <ul>
          <li>{"Al menos 20 minutos, ciudad y vía rápida."}</li>
          <li>{"¿Se va hacia un lado al frenar? ¿Vibra el volante?"}</li>
          <li>{"¿Entran bien todas las marchas? ¿Patina el embrague al acelerar en una marcha larga?"}</li>
          <li>{"¿Enfría el aire acondicionado? ¿Funcionan todas las ventanillas?"}</li>
          <li>{"Al final, apaga el motor, espera un poco, vuelve a arrancar y mira debajo del coche."}</li>
        </ul>
        <h2>{"Papeles y contrato"}</h2>
        <p>{"Permiso de circulación, ficha técnica con la ITV en vigor, libro de mantenimiento y facturas. El número de bastidor del coche tiene que coincidir con los papeles. Haz constar en el contrato los defectos conocidos, los kilómetros y si ha tenido accidentes."}</p>
        <h2>{"Cuándo irse"}</h2>
        <p>{"Prisas, papeles que faltan, un bastidor que no coincide o un motor ya caliente cuando habías pedido lo contrario: busca otro anuncio."}</p>
      </ArticleLayoutV2>
    </>
  );
}
