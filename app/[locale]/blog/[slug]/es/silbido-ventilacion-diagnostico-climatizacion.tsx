import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleESSilbidoVentilacion() {
  const faq: FaqItem[] = [
    {
      q: "&iquest;Es peligroso un silbido de ventilación?",
      a: "No, nunca directamente. Pero suele ser señal precursora de un problema más caro: filtro colmatado, rodamiento de soplador muerto o embrague del compresor de clima al final de su vida. Detectarlo a tiempo evita pasar de una reparación de 30 euros a una factura de 900 euros.",
    },
    {
      q: "&iquest;Como diferenciar un ruido de compresor y uno de soplador?",
      a: "El compresor de clima chasquea al engancharse (al encender el AC) y su ruido es constante en velocidad. El soplador, en cambio, cambia de frecuencia al subir la velocidad de ventilación. El Escaneo Sonoro separa ambos gracias a la modulación temporal.",
    },
    {
      q: "&iquest;Por que mi ventilación silba mas en invierno?",
      a: "Dos razones: el aire frío es más denso y pasa peor por un filtro colmatado, y el sistema funciona casi continuamente para desempañar. Un filtro de habitáculo de 15 euros resuelve el 60&nbsp;% de los casos.",
    },
    {
      q: "&iquest;Detecta el escaneo una fuga de clima?",
      a: "Indirectamente. Una fuga se traduce en un compresor que se engancha con mas frecuencia (ruido repetido) y a veces en un silbido del válvula de expansión por baja carga. El SVM no clasifica directamente una fuga, pero senala la anomalía de firma.",
    },
    {
      q: "&iquest;Puede venir un silbido constante de otro sitio?",
      a: "Si: una junta de puerta defectuosa que silba a 110 km/h, una toma de aire motor que sube por el salpicadero o un retrovisor mal ajustado. La IA distingue por la zona espectral: 2-4 kHz para las juntas, 6-10 kHz para la ventilación.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="es"
        title="Silbido de ventilación: diagnóstico de los ruidos de climatizacion"
        date="2026-04-12"
        author="AutoDiag EU"
        readingTime={8}
        category="Escaneo sonoro habitaculo"
      >
        <p>
          Se suelen ignorar los ruidos de ventilación porque no afectan a
          la seguridad. Gran error de apreciación: son a menudo las
          primeras senales debiles de un sistema de climatizacion que
          empieza a fatigarse, y el paso de un problema de 20 euros
          (filtro) a uno de 900 euros (compresor) se juega en tres a seis
          meses. El Escaneo Sonoro de habitáculo capta estas senales muy
          pronto.
        </p>

        <h2>El soplador y su rodamiento</h2>
        <p>
          El motor de ventilación es un pequeño motor eléctrico con un
          rodamiento de bolas interno. Cuando empieza a fatigarse, emite
          un silbido modulado por la velocidad de rotación: suave en
          velocidad 1, fuerte en velocidad 4. Es muy característico. En
          el plano espectral, el rodamiento fatigado añade armónicos
          alrededor de 2-5 kHz que no existen en un motor sano. El SVM
          habitáculo reconoce esta firma en su clase &laquo;ventilación&raquo;
          y la separa del resto.
        </p>

        <h2>El filtro de habitáculo colmatado</h2>
        <p>
          Es la causa más frecuente y la más benigna. Cuando el filtro se
          llena de polen, hojas y polvo, el aire pasa peor y crea un
          silbido en la entrada. El ruido aumenta al subir la ventilación.
          Solución: 15 euros de filtro y diez minutos de sustitución. El
          problema es que si se deja correr, el motor del soplador
          fuerza, su rodamiento se calienta y la factura pasa de 15 a
          180 euros en pocos meses.
        </p>

        <h2>La trampilla de distribución de aire</h2>
        <p>
          Un chasquido o un chirrido repetitivo al cambiar la dirección
          de aire (pies, cara, parabrisas) índica un motor de trampilla
          fatigado o una leva de plástico rota. En muchos vehículos el
          problema se vuelve invisible en el salpicadero y ya no se
          puede dirigir el aire. La sustitución cuesta entre 200 y 600
          euros según la accesibilidad. Detectado en la fase
          &laquo;chasquido ocasional&raquo;, suele bastar una limpieza y
          engrase.
        </p>

        <h2>El compresor de clima</h2>
        <p>
          El compresor puede producir varios sonidos. Un chasquido seco
          al engancharse el botón AC índica un embrague magnético
          desgastado. Un ronroneo ronco continuo índica los rodamientos
          internos del compresor agotados. Un silbido agudo durante la
          regulación suele indicar una válvula de expansión obstruida.
          Las tres firmas tienen zonas espectrales bien distintas que el
          análisis de 138 características aisla. Presupuesto: 120 euros
          para un embrague, 400 a 900 euros para un compresor completo.
        </p>

        <h2>Por que detectar pronto marca la diferencia</h2>
        <p>
          Un compresor que empieza a fatigarse fuerza al circuito
          refrigerante a calentarse mas, lo que degrada el aceite, que
          desgasta más rápido las juntas, que crean una microfuga, que
          hace girar mas el compresor, que calienta aun más. En seis
          meses se pasa de un silbido a una recarga de gas Y una
          sustitución de compresor Y un desinfectante por moho en el
          evaporador. Factura total de la inacción: 1100 euros. Factura
          al primer signo: 180 euros.
        </p>

        <h2>SVM 7 clases y la ventilación</h2>
        <p>
          La clase &laquo;ventilación&raquo; de nuestro modelo de habitáculo
          es una de las más precisas porque sus ruidos son muy
          característicos y poco mezclados con el resto. En nuestro
          conjunto de prueba supera el 80&nbsp;% de precisión individual
          (mientras que la precisión global de las 7 clases es del
          75,05&nbsp;%). Es una clase donde se puede confiar en el
          diagnóstico incluso con una sola medición.
        </p>

        <h2>Para ir mas lejos</h2>
        <p>
          Complete su lectura con los{" "}
          <Link href="/es/blog/7-bruits-habitacle-jamais-ignorer">
            7 ruidos que nunca hay que ignorar
          </Link>{" "}
          y el{" "}
          <Link href="/es/blog/controle-preventif-son-eviter-facture-cascade">
            escaneo preventivo antes de la factura en cascada
          </Link>
          . Si su silbido va acompañado de un código{" "}
          <Link href="/es/codes/p0128">P0128</Link>{" "}
          (temperatura motor baja), es posiblemente el termostato que
          mantiene el circuito demasiado frío, forzando la ventilación a
          trabajar mas para compensar en el desempanado.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
