import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleESVisionFugasBajoCoche() {
  const faq: FaqItem[] = [
    {
      q: "&iquest;Como distingue la Visión IA una fuga de aceite de una de refrigerante?",
      a: "El modelo analiza tres senales a la vez: el color de la mancha (marrón-negro para aceite motor, verde/naranja/rosa para refrigerante), la viscosidad estimada por la forma de la aureola, y la posición bajo el vehículo. Una mancha verde flúor delante del motor = refrigerante al 95&nbsp;%. Una mancha marrón-negra en el centro = aceite motor.",
    },
    {
      q: "&iquest;A partir de que tamaño debó preocuparme?",
      a: "Por debajo de 2&nbsp;cm hablamos de rezumado: vigilar, no urgente. Entre 2 y 10&nbsp;cm, la junta o el manguito fatiga de verdad, prevea intervención en 15 dias. Más de 10&nbsp;cm o si la mancha reaparece en horas: no ruede, se aconseja grúa.",
    },
    {
      q: "&iquest;Puedo rodar si veo una gota al día bajo mi coche?",
      a: "Si, pero verifique el nivel afectado cada tres dias. Una gota de aceite al día son unos 30&nbsp;ml al mes: debe compensar. Si es liquido de frenos, deje de rodar de inmediato, el circuito no tolera ninguna perdida.",
    },
    {
      q: "&iquest;Hay que poner algo bajo el coche para la deteccion?",
      a: "Un simple cartón blanco A4 puesto en el suelo antes de aparcar toda la noche basta. Por la mañana fotografía el cartón: la IA maneja mejor los contrastes sobre fondo claro y mide la mancha con precisión.",
    },
    {
      q: "&iquest;Sustituye la Visión IA una visita al taller?",
      a: "No, le avisa. Le dice que fuga, donde y con que gravedad, y le orienta a la reparación correcta. El taller sigue siendo indispensable para intervenir, pero llega con un dossier claro en vez de un presupuesto abierto.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="es"
        title="Visión IA: detectar fugas bajo su coche con un móvil"
        date="2026-04-13"
        author="AutoDiag EU"
        readingTime={9}
        category="Vision IA"
      >
        <p>
          Da marcha atrás por la mañana y ve una mancha sobre el
          hormigón. Primer reflejo: entornar los ojos y preguntarse si
          estaba ayer. Segundo reflejo, a partir de ahora: sacar el
          móvil. La Visión IA de AutoDiag EU identifica en segundos que
          fuga, donde y con que severidad. Sin ser mecánico, sin oler
          el liquido ni mojar un dedo.
        </p>

        <h2>La foto que vale un diagnóstico</h2>
        <p>
          El principio es simple: fotografía la mancha en el suelo, la
          app analiza tres dimensiones en paralelo. Primera: el color
          dominante calibrado según la luz ambiente. Segunda: textura y
          viscosidad estimadas a partir de la forma del borde y la
          aureola. Tercera: la posición bajo el vehículo — el usuario
          índica donde estaba la rueda delantera izquierda y el modelo
          triángula el origen probable.
        </p>

        <h2>El catálogo cromático de los liquidos</h2>
        <p>
          Cada liquido de un coche tiene su firma. El aceite motor
          empieza ámbar y se vuelve marrón-negro tras unos miles de
          kilómetros: graso, denso, cae bajo el bloque. El refrigerante
          existe en verde flúor, naranja, rosa o amarillo según química
          (IAT, OAT, HOAT) — fluido, ligeramente dulce, cerca de
          radiador o manguitos. El liquido de frenos es transparente a
          amarillo paja, muy fluido, fuga cerca de las ruedas o del
          cilindro maestro. La transmisión automática es rojo cereza
          nuevo, marrón usado. La dirección asistida es rojo ámbar. El
          limpiaparabrisas azul claro. Esa es la paleta.
        </p>

        <h2>La gravedad según el caudal</h2>
        <p>
          Dos manchas idénticas no cuentan lo mismo. Una mancha de
          10&nbsp;cm tras 8 horas parado es una alerta seria: unos
          200&nbsp;ml por noche. La misma acumulada en tres semanas es
          un rezumado a vigilar. Por eso la app pregunta desde cuando
          esta aparcado el coche. Con ese dato calcula un caudal en
          ml/h y lo clasifica en cuatro niveles: rezumado, fuga lenta,
          fuga moderada, fuga crítica.
        </p>

        <h2>Coger la junta antes de la rotura</h2>
        <p>
          El interés de esta deteccion precoz no es estético. Un
          retén de cigüeñal que empieza a rezumar cuesta 180 a
          350&nbsp;EUR cambiar. Ignorado seis meses, llega al volante
          motor y contamina el embrague: la factura salta a
          1400&nbsp;EUR. Un manguito de radiador que gotea cuesta
          60&nbsp;EUR. El mismo que revienta en autopista
          sobrecalienta el motor y hace saltar la junta de culata:
          2000&nbsp;EUR mínimo. La Visión IA da una o dos semanas de
          ventaja.
        </p>

        <h2>Cuando rodar, cuando grúa</h2>
        <p>
          El sistema da una recomendación clara al final del análisis.
          Rezumado ligero: rodar normal y pasar por el taller en la
          semana. Fuga lenta: verificar nivel antes de cada trayecto,
          reparación en 15 dias. Fuga moderada: trayectos a lo
          imprescindible, reparación en 48 horas. Fuga crítica de
          liquido de frenos o refrigerante importante: no rodar, grúa
          obligatoria. Misma lógica que el{" "}
          <Link href="/es/codes/p0128">código P0128</Link> — anticipar
          siempre cuesta menos.
        </p>

        <h2>Lo que la foto no puede hacer</h2>
        <p>
          La Visión IA identifica liquido y gravedad, pero no
          sustituye un diagnóstico mecánico completo. No le dice que
          junta exactamente causa la fuga — hara falta inspección en
          elevador. No detecta fugas internas que no salen al suelo,
          como una junta de culata que manda refrigerante al aceite.
          Para esos casos, el{" "}
          
            Escaneo Sonoro motor
          {" "}
          toma el relevo.
        </p>

        <h2>El protocolo que funciona</h2>
        <p>
          El método que da mejores resultados: aparque en suelo claro,
          liso y seco. Si el suelo es oscuro, deslice un cartón blanco
          A4 bajo el vehículo antes de apagar el motor. Deje reposar
          dos horas mínimo, idealmente toda la noche. Por la mañana,
          agachese a un metro, enmarque la mancha con una referencia
          en el suelo (moneda, llave) para la escala. Lance el
          escaneo. En tres segundos sabe que fuga. Haga la foto igual
          a la semana siguiente para seguir la evolución.
        </p>

        <h2>Combinar con el checkup mensual</h2>
        <p>
          La deteccion de fugas es la primera etapa de un{" "}
          
            checkup visual en cinco puntos
          {" "}
          que puede hacer en cinco minutos al mes. Otros puntos:
          desgaste de neumáticos, pastillas a través de los rayos,
          niveles bajo el capo, iluminación exterior. Si además tiene
          dongle OBD2, piense también en el{" "}
          <Link href="/es/codes/p0420">código P0420</Link> que suele
          acompañar a una fuga de aceite que ha alcanzado el
          catalizador. Las dos tecnologías — Visión y Escaneo Sonoro —
          se complementan.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
