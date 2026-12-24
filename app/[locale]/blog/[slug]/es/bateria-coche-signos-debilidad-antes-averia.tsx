import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleESBateriaDebilidad() {
  const faq: FaqItem[] = [
    {
      q: "&iquest;Cuanto dura una batería de coche de media?",
      a: "Entre 4 y 7 anos para una batería de plomo clásica en uso normal, 6 a 10 anos para una AGM de calidad. Las baterías duran cada vez menos en los coches modernos por culpa del Start/Stop y los equipamientos electrónicos. En zona fría la vida cae 1 a 2 anos. En ciudad con trayectos cortos, puede reducirse a 3 anos.",
    },
    {
      q: "&iquest;Cuales son los signos de una batería fatigada?",
      a: "Arranque lento por la mañana, sobre todo con frío. Reloj y ajustes que se resetean. Faros que se debilitan con motor parado. Testigo de batería que se enciende a veces. Corte del Start/Stop que se vuelve permanente. Ruido de rele que suena sin arrancar. La perdida progresiva de CCA es medible con un tester de 20&nbsp;EUR.",
    },
    {
      q: "&iquest;Como testear una batería uno mismo?",
      a: "Un simple multimetro da una primera indicación. Tensión en reposo tras 2&nbsp;h de parada: debe ser superior a 12,6&nbsp;V (100&nbsp;% carga). Por debajo de 12,4&nbsp;V la batería esta al 75&nbsp;%. Bajo 12,2&nbsp;V esta al 50&nbsp;% y ya degradada. Durante el arranque, la tensión no debe bajar nunca de 10&nbsp;V. Para un test real de capacidad hace falta un tester de carga o CCA (20 a 60&nbsp;EUR).",
    },
    {
      q: "&iquest;Debó elegir plomo o AGM?",
      a: "Depende del coche. Un coche sin Start/Stop y poca electrónica acepta una plomo clásica de 80 a 150&nbsp;EUR. Un coche con Start/Stop exige AGM o EFB (130 a 300&nbsp;EUR) &mdash; una plomo clásica no aguantara 18 meses. Nunca ponga una plomo clásica en un coche concebido para AGM, danaria también el alternador.",
    },
    {
      q: "&iquest;Se puede recuperar una batería ya descargada?",
      a: "Si no esta muy degradada, si. Una carga lenta (amperaje bajo durante 10 horas) puede despertar una batería que ha cogido frío o ha sido descargada por accesorio olvidado. Un cargador inteligente es indispensable. Pero si la batería esta sulfatada (más de 3 anos, descargada completamente varias veces), ya no hay gran cosa que hacer.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="es"
        title="Batería de coche: signos de debilidad antes de la avería total"
        date="2026-04-15"
        author="AutoDiag EU"
        readingTime={9}
        category="Diagnostico"
      >
        <p>
          La batería es el componente que falla en el peor momento: un
          lunes por la mañana, con frío, cuando hay que salir si o si.
          Sin embargo, una batería casi nunca muere bruscamente. Da
          senales previas, a veces durante meses. Saber reconocerlos
          permite anticipar el cambio en lugar de sufrirlo. Esta guía
          detalla cada signo, cada test posible y el buen momento para
          cambiar.
        </p>

        <h2>La regla de los tres anos</h2>
        <p>
          Una batería de coche empieza a dar signos de fatiga hacia los
          3 anos y falla del todo entre los 4 y 7 anos según el uso. A
          partir de 3 anos, haga un test de carga cada otoño &mdash;
          antes del invierno, el período mas exigente. Una batería que
          ha pasado un verano ardiente con muchas paradas puede estar
          mas cansada de lo que parece.
        </p>

        <h2>Signo 1: arranque lento con frío</h2>
        <p>
          El frío es el enemigo número uno. Una batería fatigada pierde
          hasta el 35&nbsp;% de su capacidad a cero grados y el
          50&nbsp;% a menos 18. Si su motor gira mas despacio en
          invierno que en verano, es la primera señal. Un arranque mas
          largo por la mañana que por la tarde también es típico. El
          ruido característico: el motor de arranque fuerza en lugar
          de cantar franco.
        </p>

        <h2>Signo 2: Start/Stop que rehusa funcionar</h2>
        <p>
          Los coches modernos tienen un sistema Start/Stop que solo se
          activa si la batería esta en forma. Cuando su Start/Stop
          deja de funcionar en los semáforos sin razón, la centralita
          ha comprendido que la batería no tiene las reservas
          necesarias para un rearranque limpio. Suele ser la primera
          señal visible, y desgraciadamente muchos conductores piensan
          en un bug e ignoran la alerta.
        </p>

        <h2>Signo 3: reloj y ajustes que saltan</h2>
        <p>
          Cuando la batería pasa bajo cierto umbral, incluso las
          reservas para memorias electrónicas se agotan. Resultado:
          reloj que se resetea, emisoras perdidas, contadores de
          mantenimiento a cero, a veces testigos transitorios al
          arranque. Si tiene que reprogramar sus emisoras cada semana,
          la batería esta muerta.
        </p>

        <h2>Signo 4: faros que se debilitan</h2>
        <p>
          Motor parado, faros encendidos: deben permanecer estables
          varios minutos. Si la intensidad baja visiblemente en un
          minuto, la batería ya no retiene carga. Mismo test con
          luces de emergencia: deben aguantar decenas de minutos sin
          luchar. Test simple sin herramientas.
        </p>

        <h2>Signo 5: la tensión cae en el arranque</h2>
        <p>
          Con un multimetro conectado en bornes durante el arranque,
          vera caer la tensión. En batería sana, cae de 12,6 a 10-11&nbsp;V
          y vuelve a subir. En batería fatigada, cae bajo 10&nbsp;V y
          se queda baja. Bajo 9&nbsp;V durante un arranque, cambie sin
          esperar.
        </p>

        <h2>Voltaje en reposo: el test de base</h2>
        <p>
          Motor parado al menos 2 horas, mida en bornes. 12,7&nbsp;V o
          mas: batería al 100&nbsp;%. 12,5&nbsp;V: 80&nbsp;%. 12,3&nbsp;V:
          60&nbsp;%. 12,0&nbsp;V: 30&nbsp;%. Bajo 11,8&nbsp;V: descargada
          o averiada. Valores para batería 12V clásica. En AGM los
          escalones son ligeramente distintos pero el principio es el
          mismo.
        </p>

        <h2>Alternador: el segundo sospechoso</h2>
        <p>
          Una batería que no aguanta carga puede ocultar un alternador
          fatigado. Motor al ralenti, tensión en bornes debe estar
          entre 13,8 y 14,4&nbsp;V. Mas baja: carga insuficiente. Mas
          alta (sobre 15&nbsp;V): regulador loco que sobrecarga y mata
          la batería prematuramente. El Escaneo Sonoro puede detectar
          un alternador que empieza a silbar.
        </p>

        <h2>Trayectos cortos: el asesino lento</h2>
        <p>
          Una batería necesita unos 20 minutos de rodaje para
          recuperar lo que el arranque le ha quitado. Un uso diario
          de trayectos cortos (5 a 10 minutos) la deja en déficit
          permanente. Acaba sulfatandose y muere prematuramente. Si
          esta en ese caso, ruede un poco mas lejos una vez por
          semana o use un mantenedor de carga.
        </p>

        <h2>Cambiar en el momento justo</h2>
        <p>
          No esperar a la avería total. Una batería que muestra dos o
          tres signos debe cambiarse en el mes. Cuente 80 a 300&nbsp;EUR
          según tipo y capacidad, mas montaje por profesional si su
          coche necesita codificación (BMW, Mercedes, Audi recientes).
          No olvide nunca codificar la nueva batería en esas marcas, si
          no el alternador la carga mal y muere rápido. Vea también{" "}
          <Link href="/es/blog/testigo-aceite-encendido-seguir-o-parar">
            testigo aceite encendido: seguir o parar
          </Link>
          .
        </p>
      </ArticleLayoutV2>
    </>
  );
}
