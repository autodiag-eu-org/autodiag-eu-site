import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleESPuntuacionSaludVehiculo() {
  const faq: FaqItem[] = [
    {
      q: "&iquest;Como se calcula la puntuación?",
      a: "Se parte de 100 puntos. Cada anomalía detectada resta un número de puntos según su gravedad, su fuente y la confianza asociada. Un código OBD2 crítico resta entre 15 y 25 puntos. Una firma sonora anormal con mas del 80&nbsp;% de confianza resta entre 8 y 15 puntos. Un elemento visual como una fuga mayor resta entre 10 y 20 puntos. La puntuación final esta topada en 100 y nunca es negativa.",
    },
    {
      q: "&iquest;Que nota corresponde a que salud?",
      a: "90 a 100: excelente, ninguna acción. 75 a 89: buen estado, algunos puntos a vigilar. 60 a 74: correcto pero varios elementos requieren atención. 40 a 59: preocupante, reparar rápido. 0 a 39: degradado, intervención urgente. Los umbrales estan calibrados para no alarmar sin razón a un coche que rueda normalmente.",
    },
    {
      q: "&iquest;Por que la confianza del SVM influye en la puntuación?",
      a: "Porque una deteccion al 55&nbsp;% no debe tratarse como una al 92&nbsp;%. El peso de la penalidad es proporcional a la confianza. Al 55&nbsp;%, se resta el 40&nbsp;% de la penalidad base. Al 92&nbsp;%, el 100&nbsp;%. Así se evitan falsos positivos que harian caer una nota injustamente.",
    },
    {
      q: "&iquest;Evoluciona la puntuación en el tiempo?",
      a: "Si, cada escaneo se historiza. Vera la curva de salud de su coche sobre las últimas semanas o meses. Una tendencia descendente habla más que un valor puntual. Si su puntuación cae de 92 a 78 en tres meses, es una señal clara de que algo se degrada progresivamente.",
    },
    {
      q: "&iquest;Sustituye la puntuación a una ITV?",
      a: "No, la complementa. La ITV sigue siendo la referencia legal y no queremos sustituirla. La puntuación salud es un indicador pedagógico que le ayuda a preparar su coche antes de la ITV y a evitar sorpresas el día D.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="es"
        title="Puntuación de salud del vehículo: como calculamos su nota sobre 100"
        date="2026-04-14"
        author="AutoDiag EU"
        readingTime={9}
        category="Tecnologia"
      >
        <p>
          Una cifra única que resume la salud de su coche es un viejo
          sueño. Los intentos existen desde hace anos, a veces
          simplificados al extremo (número de códigos por coeficiente)
          o tan complejos que se vuelven opacos. La puntuación AutoDiag
          EU se diseño para ser robusta, comprensible y verificable. Así
          funciona.
        </p>

        <h2>Principio básico: 100 puntos al inicio</h2>
        <p>
          Un coche perfectamente sano tiene 100 puntos. No puede ganar
          ninguno, solo perder. Cada escaneo calcula el total de
          penalidades de las tres fuentes (OBD2, sonido, visión) y lo
          resta de 100. Esta lógica inversa es intuitiva: cuanto mas
          alta la nota, mejor.
        </p>

        <h2>Fuente 1: OBD2</h2>
        <p>
          Un código resta entre 5 y 25 puntos según gravedad. Un código
          pending no confirmado resta la mitad que uno confirmado. Un
          código histórico (borrado pero trazado) aun menos. Los
          códigos se clasifican en cuatro niveles:
        </p>
        <p>
          Crítico (20 a 25): fallos de encendido múltiples, temperatura
          motor fuera de rango, presión aceite baja. Alto (12 a 18):
          lambda cansada, mezcla rica o pobre prolongada, EGR bloqueada.
          Medio (6 a 12): catalizador al límite, sensor ABS, airbag.
          Bajo (2 a 5): defectos informativos, testigos secundarios.
          Ejemplo: el{" "}
          <Link href="/es/codes/p0420">código P0420</Link>, clasificado
          medio.
        </p>

        <h2>Fuente 2: Escaneo Sonoro</h2>
        <p>
          Cada anomalía detectada por el SVM tiene un peso base y una
          confianza. Penalidad = peso base por confianza SVM, con
          umbral mínimo del 30&nbsp;% bajo el cual no se aplica nada.
          Un golpeteo motor al 85&nbsp;% de confianza con peso base 18
          resta 15 puntos. Un tiqueteo al 62&nbsp;% con peso base 10
          resta 6 puntos.
        </p>
        <p>
          Las 11 clases del SVM tienen pesos calibrados por gravedad
          motor: knock y bearing noise tienen los pesos mas altos
          (desgaste mecánico profundo), belt noise y tick pesos medios,
          air leak y exhaust leak pesos medios a bajos.
        </p>

        <h2>Fuente 3: Visión IA</h2>
        <p>
          Cada hallazgo visual se clasifica en tres niveles. Menor (3 a
          5 puntos): rastro de aceite seco, corrosión superficial
          ligera, neumático con profundidad suficiente pero desgaste
          visible. Medio (8 a 12): fuga activa, corrosión activa,
          pastilla bajo 4&nbsp;mm, neumático cerca del límite legal.
          Severo (15 a 20): fuga mayor, herrumbre perforante, pastilla
          en fin de vida, neumático en testigo de desgaste. Estos pesos
          se inspiran en los criterios ITV europeos.
        </p>

        <h2>Fusión y tope</h2>
        <p>
          La suma bruta de penalidades esta topada en 100 para evitar
          notas negativas sin sentido. Hay una regla anti-doble
          contabilidad: si un código OBD2 y un Escaneo Sonoro apuntan a
          la misma avería (por ejemplo un{" "}
          <Link href="/es/codes/p0300">P0300</Link> y un misfire
          sonoro), solo se cuenta la mayor penalidad, no las dos. Esta
          regla evita sobrepenalizar un coche con una sola avería real
          detectada por dos fuentes.
        </p>

        <h2>Interpretación honesta de los rangos</h2>
        <p>
          Una nota de 88 en un coche de 10 anos es excelente. 88 en un
          coche nuevo es correcto pero no perfecto. La cifra se lee en
          contexto. La app muestra también el delta respecto a la nota
          media de coches de la misma edad y motorizacion. Un Clio 4 de
          2016 con 82 puntos esta en la media y no debe preocupar. El
          mismo con 55 puntos pide atención inmediata.
        </p>

        <h2>La tendencia cuenta más que el valor</h2>
        <p>
          Lo que mas nos interesa no es la nota de hoy sino la derivada
          en el tiempo. Si su coche pierde 15 puntos en dos meses,
          algo pasa. Si se mantiene estable en 78 desde hace un año, es
          un equilibrio. Cada escaneo lleva marca temporal y ve la
          curva. Igual que el seguimiento de tensión arterial o
          glucemia en medicina: una medida puntual dice poco, una serie
          lo dice todo.
        </p>

        <h2>No es una nota de taller</h2>
        <p>
          Esta nota no es un veredicto de ITV ni una opinión de
          mecánico. Es un indicador pedagógico que le ayuda a entender
          el estado de su coche y a tomar decisiones informadas. Cuando
          la nota baja, sabe donde mirar. Cuando sube tras reparación,
          tiene la prueba de que la intervención sirvio. Una
          herramienta, no un oráculo.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
