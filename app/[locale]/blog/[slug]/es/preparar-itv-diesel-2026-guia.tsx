import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleESPrepararITVDiesel2026() {
  const faq: FaqItem[] = [
    {
      q: "&iquest;Que cambia en la ITV diesel en 2026?",
      a: "Los umbrales de opacimetro siguen siendo exigentes: 1,5&nbsp;m-1 para diesel posteriores a 2008 y 2,5&nbsp;m-1 para los más antiguos. El control visual del FAP es obligatorio: FAP ausente o recortado significa segunda visita automática. El AdBlue se verifica en Euro&nbsp;6, cualquier fallo SCR se penaliza. En 2026 los controles reforzados sobre los sistemas de descontaminacion toman aun más importancia.",
    },
    {
      q: "&iquest;Como evitar una segunda visita por opacidad?",
      a: "Haga varias regeneraciones forzadas del FAP dos semanas antes: conduzca 30 minutos por autovia a 3000 rpm mínimo, dos veces. Use un aditivo catalizador si hace sobre todo ciudad. Compruebe que su válvula EGR no este bloqueada. Controle las fugas de admisión que falsean la mezcla.",
    },
    {
      q: "&iquest;Cuanto cuesta reparar un FAP obstruido?",
      a: "Una limpieza profesional en estación especializada cuesta entre 200 y 400&nbsp;EUR. Una regeneración forzada en taller se factura 80 a 150&nbsp;EUR. Un cambio completo de FAP varia entre 1000 y 2500&nbsp;EUR según el vehículo. La prevención cuesta mucho menos que la intervención curativa.",
    },
    {
      q: "&iquest;Que hacer si el coche es rechazado por AdBlue?",
      a: "Nunca conducir en modo degradado durante mucho tiempo: la centralita acaba bloqueando el arranque. Compruebe primero el sensor NOx (cambio 200 a 450&nbsp;EUR), luego el inyector AdBlue (180 a 350&nbsp;EUR). Un código P229F o P2BAD en el OBD2 apunta directamente a la avería. Luego haga un ciclo completo de descontaminacion antes de volver a pasar la ITV.",
    },
    {
      q: "&iquest;Los diesel antiguos siguen pasando la ITV en 2026?",
      a: "Si, pero con menor tolerancia. Los diesel Euro&nbsp;3 y Euro&nbsp;4 son objeto de un control visual de FAP mas estricto. Los Euro&nbsp;2 y anteriores se gestionan con umbrales específicos. En las ZBE el acceso esta restringido, pero la ITV en si sigue siendo accesible mientras el vehículo respete los umbrales de opacidad y ruido.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="es"
        title="Preparar la ITV diesel 2026: guía completa"
        date="2026-04-15"
        author="AutoDiag EU"
        readingTime={10}
        category="Guia practica"
      >
        <p>
          La ITV diesel da miedo. Los umbrales de opacidad son mas estrictos
          que en gasolina, los sistemas de descontaminacion son fragiles y
          una segunda visita por FAP puede costar hasta 2500&nbsp;EUR. Sin
          embargo, con una buena preparación y algunas verificaciones, la
          gran mayoría de rechazos se pueden evitar. Esta guía le explica
          exactamente que hacer, cuando hacerlo y cuanto cuesta si tiene que
          pasar a la reparación.
        </p>

        <h2>Los 5 puntos que hacen fallar una ITV diesel</h2>
        <p>
          Estadisticamente, el 60&nbsp;% de las segundas visitas diesel
          conciernen uno de estos cinco puntos: opacimetro demasiado alto,
          FAP recortado o ausente, fallo AdBlue (SCR), fuga de escape o
          sensor de presión diferencial obstruido. Los cuatro primeros son
          penalizadores, el último se detecta a menudo antes de la ITV con
          un simple escaneo OBD2.
        </p>

        <h2>Opacimetro: entender el test</h2>
        <p>
          El técnico monta un opacimetro en la salida de escape y realiza
          tres aceleraciones libres con motor caliente. El aparato mide la
          absorción luminosa de los humos. Umbrales 2026: 1,5&nbsp;m-1 para
          diesel Euro&nbsp;5 y Euro&nbsp;6 (post-2011), 2,5&nbsp;m-1 para
          diesel antiguos. Un FAP en buen estado da tipicamente valores
          entre 0,2 y 0,8&nbsp;m-1. Más allá de 1,2 es un warning serio.
        </p>

        <h2>Preparar el FAP antes de la ITV</h2>
        <p>
          El FAP se regenera en fase activa (pasiva a más de 60&nbsp;km/h) y
          en fase forzada (post-inyección, temperatura 600 grados). Si hace
          sobre todo ciudad, el FAP no se regenera completamente y acaba
          obstruyendose. Dos semanas antes de la ITV, coja la autovia para
          dos trayectos de 30&nbsp;minutos mínimo a más de 2500&nbsp;rpm.
          Esto fuerza varios ciclos de regeneración y limpia los holines
          acumulados. Para mas detalles, vea{" "}
          <Link href="/es/blog/preparar-itv-2026">
            la guía general ITV 2026
          </Link>
          .
        </p>

        <h2>AdBlue y SCR: la trampa de los Euro&nbsp;6</h2>
        <p>
          Los diesel Euro&nbsp;6 usan AdBlue para reducir los NOx vía un
          catalizador SCR. Si el sistema falla, la centralita pasa a modo
          degradado y acaba bloqueando el arranque tras cierto número de
          reinicios. Causas frecuentes: sensor NOx aguas abajo al final de
          vida (200 a 450&nbsp;EUR), inyector AdBlue sucio (180 a
          350&nbsp;EUR), cristalización del deposito en invierno o bomba
          AdBlue fatigada (350 a 600&nbsp;EUR). Un código{" "}
          <Link href="/es/codes/p0420">P0420</Link> asociado a P229F, P20EE
          o P2BAD es típico. Escanee antes de pasar la ITV.
        </p>

        <h2>Fugas de escape: el silenciador en la mira</h2>
        <p>
          Una fuga antes del catalizador o del FAP falsea las medidas y
          degrada la eficacia de descontaminacion. El técnico inspecciona
          visualmente y prueba con su opacimetro. Fugas frecuentes: colector
          (junta fatigada), flexible tras turbo (fisuras) o silenciador
          trasero (corrosión). Una pequeña reparación por soldadura cuesta
          80 a 150&nbsp;EUR. Un cambio de línea trasera completa 400 a
          900&nbsp;EUR. El Escaneo Sonoro detecta las fugas por su firma
          acústica &mdash; vea{" "}
          
          el control preventivo por el sonido
          
          .
        </p>

        <h2>Controles visuales adicionales</h2>
        <p>
          Más allá de la mecánica pura, el técnico también verifica:
          manchas de aceite bajo el motor, estado de manguitos de turbo,
          ausencia de testigos encendidos (motor, ABS, airbag, AdBlue),
          funcionamiento de luces, estado de neumáticos, holguras en
          rótulas y silentblocks. Un prechequeo visual en cinco puntos
          cubre lo esencial en menos de cinco minutos.
        </p>

        <h2>Dos semanas antes: la checklist completa</h2>
        <p>
          Día J-14: dos trayectos largos de autovia para regenerar el FAP.
          Día J-10: escaneo OBD2 completo, corrección de códigos. Día J-7:
          verificación visual de fugas de escape y manchas de aceite. Día
          J-5: control de neumáticos, luces, liquido limpiaparabrisas. Día
          J-3: Escaneo Sonoro para detectar ruidos anormales. Día J: cita
          confirmada, coche caliente al llegar, deposito AdBlue al menos a
          la mitad.
        </p>

        <h2>ZBE e ITV: dos cosas distintas</h2>
        <p>
          Muchos confunden: la ITV verifica la conformidad técnica
          (emisiones medidas, sistemas presentes), la ZBE verifica la
          etiqueta ambiental (categoría administrativa ligada a la fecha de
          primera matriculacion). Puede pasar la ITV con un coche etiqueta
          B o C, pero no forzosamente circular en centro ciudad. La ITV no
          cambia su etiqueta.
        </p>

        <h2>Si cae la segunda visita</h2>
        <p>
          Sin pánico. La segunda visita se hace en los dos meses y solo
          remide los puntos rechazados. Prioridad: identificar
          precisamente el punto bloqueante gracias al informe, corregir
          rápido y volver a pasar. Para un FAP rechazado, considere una
          limpieza profesional antes que un cambio. Para una fuga de
          escape, una soldadura dirigida suele bastar. Para un problema
          AdBlue, escanee primero. Vea también{" "}
          <Link href="/es/codes/p0300">el código P0300</Link> que acompana
          a menudo los fallos de combustión diesel.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
