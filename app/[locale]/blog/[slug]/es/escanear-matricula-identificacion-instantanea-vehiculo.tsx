import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleESEscanearMatricula() {
  const faq: FaqItem[] = [
    {
      q: "&iquest;Cuanto tarda el escaneo de una matrícula?",
      a: "Menos de dos segundos en condiciones normales. El OCR lee los caracteres, consulta la base europea y devuelve marca, modelo, año, cilindrada y combustible. Si la luz es mala o la matrícula está sucia, el tiempo puede subir a cuatro segundos pero el resultado sigue siendo fiable a más del 95&nbsp;%.",
    },
    {
      q: "&iquest;El escaneo de matrícula funciona en todos los países europeos?",
      a: "Funciona en los formatos estándar de la UE más Suiza y Reino Unido. Algunas matrículas personalizadas o diplomáticas no devuelven datos técnicos, pero el OCR identifica correctamente los caracteres. Las bases técnicas están cubiertas para Francia, Alemania, Bélgica, España, Italia, Portugal, Reino Unido, Países Bajos y Suiza.",
    },
    {
      q: "&iquest;Puedo escanear la matrícula de un coche que quiero comprar de ocasión?",
      a: "Es precisamente el uso principal. Llega delante del vehículo, escanea la matrícula, compara instantáneamente con el anuncio. Marca, modelo, año, energía: todo debe cuadrar. Si el anuncio dice gasolina y la base dice diésel, se da la vuelta antes incluso de negociar el precio.",
    },
    {
      q: "&iquest;La Visión IA detecta si una matrícula ha sido manipulada?",
      a: "Detecta las incoherencias básicas: formato no conforme al país declarado, caracteres mal alineados, fondo anormal. Pero no sustituye una verificación administrativa completa. Para una transacción, exija siempre el permiso de circulación y el informe de cargas como complemento.",
    },
    {
      q: "&iquest;Los datos recuperados incluyen el kilometraje y el historial?",
      a: "No, el escaneo de matrícula solo da las características técnicas del vehículo: marca, modelo, motorización, año, combustible, emisiones. Para el historial completo (accidentes, km, mantenimiento) hay que escanear el VIN que contiene 17 caracteres únicos.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="es"
        title="Escanear una matrícula: identificación instantánea del vehículo"
        date="2026-04-13"
        author="AutoDiag EU"
        readingTime={8}
        category="Compra ocasion"
      >
        <p>
          Imagine: está en un parking delante de un Golf VII que le
          interesa, el vendedor insiste en una versión TSI de 2016 con
          pocos kilómetros. Saca su teléfono, encuadra la matrícula,
          pulsa una vez. Dos segundos después, la aplicación le
          responde: Volkswagen Golf VII, 1.6 TDI 110 cv, matriculación
          2014. Conversación terminada. Acaba de evitar una estafa. Es
          exactamente lo que hace el escáner de matrícula de AutoDiag
          EU, y es la funcionalidad más útil que hemos añadido para los
          compradores de ocasión.
        </p>

        <h2>El OCR al servicio del comprador desconfiado</h2>
        <p>
          El sistema se basa en dos piezas técnicas: un OCR optimizado
          para los formatos de matrículas europeas, y una base de datos
          de matriculaciones que devuelve las características técnicas
          del vehículo. El OCR gestiona los nueve formatos principales
          de la UE, más Suiza y UK. Sabe distinguir el cero de la letra
          O, el uno de la letra I, y corrige automáticamente las
          inversiones debidas a un ángulo de toma. Una vez leídos los
          caracteres, se envían a la API de referencia que devuelve la
          ficha técnica en unos cientos de milisegundos.
        </p>

        <h2>Lo que obtiene en dos segundos</h2>
        <p>
          La respuesta contiene: la marca, el modelo exacto con su nivel
          de acabado si está disponible, la cilindrada y la potencia, el
          tipo de combustible (gasolina, diésel, híbrido, eléctrico, GLP,
          GNV, E85), el año de primera matriculación, y la norma Euro de
          emisiones (Euro 4, 5, 6, 6d). Para un comprador, esta
          información permite verificar si el vehículo es compatible con
          las zonas de bajas emisiones de su ciudad, si la motorización
          anunciada se corresponde con la realidad, y si el año es
          coherente con el kilometraje mostrado en el cuentakilómetros.
        </p>

        <h2>La prueba del café</h2>
        <p>
          Mi uso favorito: antes de ir a ver un vehículo, escaneo la
          matrícula desde las fotos del anuncio en línea. Si el vendedor
          ha pixelado la matrícula, pido una foto nítida. Si la
          respuesta de la IA no se corresponde con el anuncio (energía
          diferente, año desfasado dos años, modelo de gama más baja),
          ni siquiera tengo que desplazarme. He ahorrado un viaje inútil,
          una hora de negociación y probablemente un cuentakilómetros
          falso. De cada diez anuncios escaneados así, de media dos
          plantean problemas.
        </p>

        <h2>El reglamento europeo y su vida privada</h2>
        <p>
          Una pregunta vuelve: &iquest;es legal escanear cualquier
          matrícula? Sí. Una matrícula es pública por definición. En
          cambio, cruzar esta matrícula con los datos personales del
          propietario está prohibido, y AutoDiag EU no lo hace. Usted
          recibe la ficha técnica del vehículo, no el nombre o la
          dirección del propietario. Esta distinción es esencial y
          respeta el RGPD al pie de la letra. Las consultas no se
          almacenan, no constituyen un perfil.
        </p>

        <h2>El caso del propietario</h2>
        <p>
          Si escanea la matrícula de su propio coche, la aplicación
          puede crear automáticamente un perfil de vehículo: marca,
          modelo, año, combustible precargados. Gana cinco minutos de
          entrada manual. Este perfil sirve luego para personalizar los
          diagnósticos OBD2, orientar la{" "}
          <Link href="/es/blog/preparer-ct-2026">ITV</Link> y adaptar
          los consejos de mantenimiento. El escaneo es una puerta de
          entrada, no una simple curiosidad.
        </p>

        <h2>Cuando el escaneo falla</h2>
        <p>
          Tres casos plantean problemas. Las matrículas personalizadas o
          con demasiados caracteres de fantasía devuelven un OCR limpio
          pero ningún dato técnico. Las matrículas antiguas (antes de
          2009 en Francia, formato FNI) funcionan pero los datos son
          menos completos. Las matrículas extranjeras fuera de la UE
          (Noruega, Serbia, Turquía) salen del perímetro. En estos
          casos, la aplicación le propone escanear directamente el VIN
          para obtener la misma información, más completa.
        </p>

        <h2>La combinación ganadora matrícula + VIN + OBD2</h2>
        <p>
          Para una verificación completa antes de comprar, el protocolo
          AutoDiag EU combina tres capas. Primera capa: el escaneo de
          matrícula en diez segundos para verificar la coherencia
          básica. Segunda capa: el{" "}
          <Link href="/es/blog/scanner-vin-decoder-historique-complet-voiture">
            escaneo VIN
          </Link>{" "}
          para recuperar el historial (accidentes, kilometraje,
          mantenimiento). Tercera capa: la conexión OBD2 si hay dongle
          disponible, para leer los códigos almacenados y pendientes.
          Con estas tres capas ve en quince minutos lo que una
          inspección tradicional tarda una hora en encontrar. Es el
          poder del{" "}
          <Link href="/es/blog/autodiag-vs-taller-ahorros">
            autodiagnóstico frente a la visita al taller
          </Link>
          .
        </p>
      </ArticleLayoutV2>
    </>
  );
}
