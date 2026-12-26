import Link from "next/link";
import { ArticleLayout } from "../_shared/ArticleLayout";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleESLeerCodigosOBD2Movil() {
  const faq: FaqItem[] = [
    {
      q: "¿Qué adaptador ELM327 es recomendable en España?",
      a: "Un adaptador Bluetooth Vgate (iCar 2 o iCar Pro) cuesta de 20 a 40 EUR y funciona bien con Android. Los adaptadores chinos de 10 EUR suelen ser clones imprecisos. Para iPhone necesitas un adaptador BLE (Bluetooth Low Energy), no Bluetooth clásico.",
    },
    {
      q: "¿Es legal leer los códigos OBD2 uno mismo?",
      a: "Sí, totalmente. El puerto OBD2 es un estándar legal obligatorio para diagnóstico. Puedes leer todas las veces que quieras. Al borrar códigos antes de la ITV hay que tener cuidado: los monitores de preparación se reinician y el inspector puede detectarlo.",
    },
    {
      q: "¿Desde qué año tiene mi coche puerto OBD2?",
      a: "En Europa, los coches de gasolina desde 2001 y los diésel desde 2004 llevan OBD2 obligatorio. Los anteriores solo tienen conectores propios de marca que no funcionan con ELM327.",
    },
    {
      q: "¿Dónde está el puerto OBD2?",
      a: "En el 90 por ciento de los casos, debajo del volante a la izquierda de la columna de dirección. En algunos modelos tras una tapa, en la consola central o en la guantera. El manual del coche indica la ubicación exacta.",
    },
    {
      q: "¿Puedo ver datos en tiempo real también?",
      a: "Sí. AutoDiag EU muestra datos en vivo: rpm, temperatura del refrigerante, sonda lambda, caudalímetro y corrección de combustible. Así puedes detectar problemas antes de que se guarde un código de avería.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayout
        locale="es"
        title="Cómo leer códigos OBD2 con tu móvil"
        date="2026-04-10"
        author="AutoDiag EU"
        readingTime={9}
        category="Tutorial"
      >
        <p>
          Leer un código de avería en un taller en España cuesta entre 25 y
          60 EUR, y hasta 90 EUR en concesionarios. Lo absurdo: el mecánico
          conecta un adaptador, lee el código y te pasa la factura. Con 20
          EUR para un adaptador ELM327 y una app gratuita como AutoDiag EU,
          haces exactamente lo mismo tú mismo en menos de 60 segundos. Aquí
          está la guía paso a paso.
        </p>

        <h2>¿Qué es el OBD2?</h2>
        <p>
          OBD2 significa &laquo;On-Board Diagnostics 2&raquo;. Desde 2001
          (gasolina) y 2004 (diésel), todos los coches nuevos matriculados
          en la UE llevan un puerto estándar de 16 pines. A través de él,
          talleres (¡y tú!) pueden leer códigos de avería, datos en tiempo
          real y valores de emisiones. Los códigos son internacionales: un
          P0420 en un SEAT significa lo mismo que en un Ford o un Renault.
        </p>

        <h2>Paso 1: Elige el adaptador correcto</h2>
        <p>
          El famoso <strong>chip ELM327</strong> es el estándar de facto.
          Lo encuentras en cientos de adaptadores desde 10 EUR. Nuestras
          recomendaciones para España:
        </p>
        <ul>
          <li>
            <strong>Vgate iCar 2 Bluetooth (25 EUR):</strong> fiable con
            Android.
          </li>
          <li>
            <strong>Vgate iCar Pro BLE (40 EUR):</strong> compatible con
            iPhone (Bluetooth Low Energy) y Android.
          </li>
          <li>
            <strong>OBDLink MX+ (90 EUR):</strong> solución profesional
            rápida para marcas premium.
          </li>
        </ul>
        <p>
          Evita adaptadores por debajo de 15 EUR. Suelen llevar chips
          falsos, dan datos imprecisos y son incompatibles con protocolos
          CAN nuevos.
        </p>

        <h2>Paso 2: Instala AutoDiag EU</h2>
        <p>
          Descarga la app gratis desde Google Play. Sin tarjeta, sin
          registro para funciones básicas. Abre la app. Te guía en tres
          pantallas hasta el inicio.
        </p>

        <h2>Paso 3: Conecta el adaptador</h2>
        <p>
          Busca el puerto OBD2. En el 90 por ciento de casos está debajo
          del volante a la izquierda de la columna de dirección. En
          algunos modelos oculto tras una tapa (BMW, Audi). Gira la llave
          a posición II (contacto, sin arrancar) o enciende el motor. El
          adaptador debe mostrar un LED rojo y otro azul.
        </p>

        <h2>Paso 4: Empareja por Bluetooth</h2>
        <p>
          Ve a los ajustes de Bluetooth del móvil y busca &laquo;OBDII&raquo;
          o &laquo;Vgate&raquo;. El código suele ser{" "}
          <strong>1234</strong> o <strong>0000</strong>. Una vez
          emparejado, se conectará automáticamente. Abre AutoDiag EU y la
          app detectará el adaptador y establecerá la conexión OBD2.
        </p>

        <h2>Paso 5: Lee los códigos de avería</h2>
        <p>
          Pulsa &laquo;Leer códigos&raquo;. En cinco segundos verás todos
          los códigos activos y almacenados. Cada código se explica en
          español con causas típicas y rango de precios. Ejemplos:{" "}
          <Link href="/es/codes/p0420">P0420</Link>,{" "}
          <Link href="/es/codes/p0171">P0171</Link>,{" "}
          <Link href="/es/codes/p0300">P0300</Link>. Puedes compartir los
          códigos por email o guardarlos en PDF para discutirlos con el
          taller.
        </p>

        <h2>Paso 6: Datos en tiempo real y escaneo audio</h2>
        <p>
          Más allá de los códigos, AutoDiag EU ofrece datos en vivo: rpm,
          refrigerante, sonda lambda, caudalímetro y muchos más. El
          escaneo audio es útil: acerca el móvil al motor y la IA analiza
          el sonido para detectar problemas típicos como rodamientos,
          picado o correas.
        </p>

        <h2>Paso 7: Borrar códigos &mdash; con cuidado</h2>
        <p>
          Borrar es posible pero recuerda: la causa no desaparece. El
          código volverá en 50 a 200 km. ¡Sobre todo NO borres justo antes
          de la ITV! Los monitores se reinician y el inspector lo detecta
          al instante. Primero arregla la causa, luego borra, luego conduce
          200 km.
        </p>

        <h2>Lo que ahorras al año</h2>
        <p>
          Un conductor medio en España enciende el testigo del motor 2 o 3
          veces al año. A 40 EUR por diagnóstico, son 80 a 120 EUR al año.
          El adaptador de 25 EUR se amortiza a la primera. En 5 años: más
          de 400 EUR de ahorro &mdash; sin tocar una sola pieza.
        </p>

        <h2>Conclusión</h2>
        <p>
          Un adaptador de 25 EUR más una app gratuita sustituye cualquier
          visita al taller para el simple diagnóstico. AutoDiag EU lo hace
          todo en español y explica cada código en lenguaje comprensible.
          Mantienes el control de tu coche &mdash; y de tu cartera.
        </p>
      </ArticleLayout>
    </>
  );
}
