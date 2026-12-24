import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleESDiagnosticoPreventivo() {
  const faq: FaqItem[] = [
    {
      q: "&iquest;Cuanto se puede ahorrar realmente con un diagnóstico preventivo?",
      a: "En un uso normal con un coche de más de cinco anos, se observan fácilmente entre 800 y 2500&nbsp;EUR de ahorro al año. Procede de averías detectadas antes de romper (rodamientos, distribución, lambda) y de piezas cambiadas en el buen momento. El ahorro no viene de una sola pieza grande sino de la acumulación de pequeñas decisiones a tiempo.",
    },
    {
      q: "&iquest;Es útil un Escaneo Sonoro mensual?",
      a: "Si. La mayoría de los desgastes mecánicos evolucionan durante semanas o meses. Un escaneo mensual muestra la curva y no solo la foto. Una confianza que pasa del 15&nbsp;% al 60&nbsp;% en bearing noise en tres meses es una señal clara imposible de detectar con un solo escaneo.",
    },
    {
      q: "&iquest;Que averías son mas rentables de prevenir?",
      a: "En orden: rotura motor por distribución olvidada (hasta 5000&nbsp;EUR de ahorro), catalizador destruido por lambda cansada (1500 a 2500&nbsp;EUR), turbo roto por falta de aceite (1500 a 3000&nbsp;EUR), caja de cambios quemada por embrague que pátina demasiado (2000 a 4500&nbsp;EUR), y neumáticos destruidos por defecto de alineación o amortiguador (300 a 800&nbsp;EUR).",
    },
    {
      q: "&iquest;Como priorizar con varias alertas?",
      a: "Use la puntuación de salud: trate primero lo que mas pesa. Un código OBD2 crítico va antes que una anomalía sonora al 55&nbsp;% de confianza. Una fuga visual activa va antes que una corrosión superficial ligera. La puntuación da la jerarquía de un vistazo.",
    },
    {
      q: "&iquest;Hay que repararlo todo de inmediato?",
      a: "No. Algunas anomalías pueden vigilarse antes de tratarse, siempre que se vigilen de verdad. La app sigue la evolución y alerta cuando se cruza un umbral. La reparación inmediata solo hace falta en averías críticas o de seguridad.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="es"
        title="Diagnóstico preventivo: como ahorrar varios miles de euros al año"
        date="2026-04-14"
        author="AutoDiag EU"
        readingTime={10}
        category="Ahorro"
      >
        <p>
          A nadie le gusta pagar una reparación no prevista. Un
          presupuesto de 1800&nbsp;EUR un viernes por la tarde es el
          momento en que uno se pregunta por que no vio venir nada. La
          mayoría de las veces, esas grandes facturas no son fatales.
          Son pequeñas averías dejadas sin tratar hasta que rompen otra
          cosa. El diagnóstico preventivo tiene un solo objetivo: cortar
          esa cascada.
        </p>

        <h2>La regla de oro: detectar antes de romper</h2>
        <p>
          Un rodamiento de rueda que empieza a marcar cuesta
          150&nbsp;EUR. Dejado demasiado tiempo, destruye el buje
          (400&nbsp;EUR), estropea el disco por calentamiento
          (120&nbsp;EUR), gasta un neumático en diagonal (180&nbsp;EUR)
          y hasta fragiliza la mangueta (250&nbsp;EUR). Detectado a
          tiempo: 150&nbsp;EUR. Tarde: 900&nbsp;EUR. El Escaneo Sonoro
          capta la firma bearing noise desde el 5&nbsp;% de desgaste
          anormal. Vea{" "}
          
          el artículo sobre rodamientos
          
          .
        </p>

        <h2>Caso 1: la sonda lambda cansada</h2>
        <p>
          Una lambda aguas arriba tiene una vida típica de
          150000&nbsp;km. Al fatigarse, envia valores sesgados a la
          centralita que compensa enriqueciendo la mezcla. Consumo al
          alza, catalizador sobreexigido, luego un{" "}
          <Link href="/es/codes/p0420">P0420</Link> cuando el
          catalizador esta atacado. Reparar la lambda a tiempo: 80 a
          150&nbsp;EUR. Reparar lambda + catalizador: 1200 a
          2000&nbsp;EUR. La deteccion preventiva ve la deriva mucho
          antes del umbral de código.
        </p>

        <h2>Caso 2: la correa de distribución</h2>
        <p>
          El escenario catástrofe por excelencia. En motor de
          interferencia (la mayoría de los modernos), una rotura de
          distribución golpea las válvulas contra los pistones. 3500 a
          6000&nbsp;EUR. Una distribución cambiada a tiempo (100000 a
          160000&nbsp;km según modelo) cuesta 500 a 1200&nbsp;EUR. El
          Escaneo Sonoro identifica firmas de holgura o tensión
          anormal antes de la rotura.
        </p>

        <h2>Caso 3: el turbo y sus charcos</h2>
        <p>
          Un turbo que empieza a gotear aceite por el rodamiento de eje
          acaba sin lubricación y se agarrota. La deteccion visual de
          una traza de aceite en el manguito de admisión mas un silbido
          anormal permite intervenir por 400 a 800&nbsp;EUR. Un turbo
          fundido: 1500 a 3000&nbsp;EUR, mas daños por aceite tragado
          si llega lejos.
        </p>

        <h2>Caso 4: los amortiguadores y sus daños colaterales</h2>
        <p>
          Un amortiguador que fuga deja progresivamente de amortiguar.
          El neumático rebota, el desgaste se hace desigual, los discos
          calientan mas, el tren rodante envejece más rápido. Un par de
          amortiguadores: 300 a 500&nbsp;EUR. No cambiarlos: un par de
          neumáticos al año a 400&nbsp;EUR mas desgaste acelerado. El
          análisis acelerometro del Drive Test mide el coeficiente zeta
          sin desmontar.
        </p>

        <h2>Caso 5: inyectores diesel obturados</h2>
        <p>
          Un inyector que gotea envia mas carburante del previsto al
          cilindro. Síntoma: consumo anormal, humos negros, misfire
          ocasional. Dejado demasiado tiempo, dana el pistón o el FAP.
          Limpiar o cambiar a tiempo: 150 a 400&nbsp;EUR. Reparar los
          daños: 1500&nbsp;EUR y mas. La fusión Escaneo Sonoro (clase
          injector noise) + OBD2 (fuel trims anormales) da una
          deteccion precoz fiable.
        </p>

        <h2>El balance anual de un propietario atento</h2>
        <p>
          Ejemplo cifrado en un coche de 9 anos, 130000&nbsp;km.
          Durante el año, la app detecto: una deriva lambda (reparada
          por 110&nbsp;EUR, 1000&nbsp;EUR ahorrados en el catalizador),
          un rodamiento naciente (180&nbsp;EUR, 600&nbsp;EUR ahorrados
          en disco y neumático), inicio de fuga turbo (400&nbsp;EUR de
          retoque, 1800&nbsp;EUR ahorrados en cambio completo), y
          desgaste de pastillas detectado con antelación (70&nbsp;EUR,
          250&nbsp;EUR ahorrados en disco rayado). Gasto total:
          760&nbsp;EUR. Ahorro total: 3650&nbsp;EUR. Margen neto: unos
          2890&nbsp;EUR al año.
        </p>

        <h2>La paradoja de la prevención</h2>
        <p>
          El problema de la prevención es que nunca se ven las
          catástrofes evitadas. Solo se ve el precio de las pequeñas
          reparaciones hechas. Por eso muchos propietarios descuidan el
          diagnóstico preventivo. La puntuación de salud, historiada en
          la app, hace este comparativo visible y concreto. Vea{" "}
          
          como se calcula la puntuación de salud
          
          .
        </p>

        <h2>El verdadero lujo es la tranquilidad</h2>
        <p>
          Más allá de las cifras, el diagnóstico preventivo aporta
          algo difícil de monetizar: sabe en que estado esta su coche.
          Sin dudas, sin angustia, sin sorpresas de presupuesto. Se va
          de fin de semana sabiendo que todo esta OK. Vende su coche
          con historial claro y puntuación reciente. Eso también tiene
          valor.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
