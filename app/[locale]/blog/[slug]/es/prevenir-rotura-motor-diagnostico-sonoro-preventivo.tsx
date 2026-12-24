import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleESPrevenirRoturaMotor() {
  const faq: FaqItem[] = [
    {
      q: "&iquest;Con que frecuencia hay que hacer un escaneo sonoro preventivo?",
      a: "Una vez al mes basta para un uso diario. Eso establece una línea base y detecta las derivas. Si haces muchos kilómetros (más de 30&nbsp;000 al año), pasa a dos veces al mes. Antes de un viaje largo o de las vacaciones, escanea sistemáticamente.",
    },
    {
      q: "&iquest;Basta con un escaneo al ralenti?",
      a: "No. Un ralenti muestra los juegos mecánicos pero no las averías bajo carga (turbo, fugas de aire). Lo ideal es grabar al ralenti caliente y luego manteniendo 2500&nbsp;rpm. Esas dos capturas cubren la mayoría de las averías detectables.",
    },
    {
      q: "&iquest;Cuanto dinero ahorra de media un escaneo preventivo?",
      a: "Muy variable. En 100 conductores seguidos durante un año, los ahorros medios son de unos 340&nbsp;EUR gracias a reparaciones hechas pronto. Para quienes han cogido una avería grande antes de la rotura, el ahorro supera los 2000&nbsp;EUR.",
    },
    {
      q: "&iquest;La IA puede decirme cuanto tiempo me queda antes de la rotura?",
      a: "No directamente, pero te da una tendencia. Si escaneas una vez al mes, ves si una predicción empeora. Un ruido de rodamiento que pasa del 20&nbsp;% al 55&nbsp;% en tres meses es una señal clara.",
    },
    {
      q: "&iquest;El diagnóstico preventivo sustituye a las revisiones?",
      a: "No, las completa. Las revisiones oficiales siguen siendo obligatorias para el cambio de aceite, filtros, liquido de frenos, correas. El escaneo sonoro te alerta entre dos revisiones sobre las derivas que el fabricante solo verifica cada 20 o 30&nbsp;000&nbsp;km.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="es"
        title="Prevenir la rotura de motor gracias al diagnóstico sonoro preventivo"
        date="2026-04-11"
        author="AutoDiag EU"
        readingTime={10}
        category="Prevencion"
      >
        <p>
          Un dato que mereceria mas atención: el 70&nbsp;% de las roturas
          de motor en Europa ocurren en motores que, tres meses antes, ya
          daban senales detectables. Rodamiento que empieza a marcar,
          juego de distribución que se acentua, inyector que pierde junta,
          turbo cuyo eje coge holgura. Derivas menores, invisibles para el
          conductor, pero perfectamente legibles para un micrófono y un
          algoritmo bien entrenado. El diagnóstico preventivo por sonido
          es exactamente eso: atrapar esas senales antes de que cuesten
          caras.
        </p>

        <h2>Por que las averías caras son todas previsibles</h2>
        <p>
          Una biela nunca se rompe de golpe. Da senales durante cientos de
          kilómetros: un ligero golpeteo bajo carga, luego un golpeteo al
          ralenti, luego un consumo de aceite creciente, luego la rotura.
          Una correa de distribución que salta tampoco es sorpresa: el
          tensor emite un ruido específico semanas antes, la propia correa
          cambia ligeramente su firma espectral.
        </p>

        <h2>El efecto cascada: una avería desencadena diez</h2>
        <p>
          Un rodamiento de cigueenal que empieza a gastarse produce
          partículas metálicas en el aceite. Esas partículas, arrastradas
          por la bomba, gastan el resto de los cojinetes, los soportes de
          árbol de levas, el turbo si tienes. En tres meses, una
          reparación de 500&nbsp;EUR se convierte en un motor completo a
          rehacer por 4500&nbsp;EUR. El escaneo preventivo corta esa
          cascada de raíz.
        </p>

        <h2>Las averías mas rentables de coger pronto</h2>
        <p>
          Según nuestro análisis de clientes, aquí el ranking por retorno
          de inversión. Primero: la correa de distribución. Deteccion
          temprana 450&nbsp;EUR, rotura tardía hasta 8000&nbsp;EUR en
          motor de interferencia. Ratio 1 a 17. Segundo: el rodamiento de
          biela. Deteccion 800&nbsp;EUR, rotura 4500&nbsp;EUR. Tercero: el
          turbo. Deteccion 700&nbsp;EUR, rotura 2200&nbsp;EUR mas daños
          anexos. Cuarto: los inyectores. Deteccion 200&nbsp;EUR, cambio
          completo hasta 2000&nbsp;EUR.
        </p>

        <h2>Como montar un seguimiento mensual</h2>
        <p>
          El método mas simple es hacer un escaneo el primer sábado de
          cada mes, siempre en las mismas condiciones: motor caliente
          tras 10 minutos de ruta, ventanillas cerradas, ventilación
          apagada, teléfono sobre el capot en el mismo sitio. La app
          graba y compara con los escaneos previos. Si una clase de avería
          ve subir su confianza, recibes aviso.
        </p>

        <h2>Cuando el escaneo detecta algo</h2>
        <p>
          Cuando una predicción supera el 60&nbsp;%, actua. Haz un segundo
          escaneo 48 horas después para confirmar. Si la confianza se
          mantiene, pasa por taller o, si la reparación es sencilla, hazla
          tu mismo. Entre 30 y 60&nbsp;%, vigila. Bajo 30&nbsp;%, el
          sistema es prudente pero no es aleatorio: algo ligero ha
          aparecido, tomanota.
        </p>

        <h2>El papel del histórico</h2>
        <p>
          Un escaneo aislado no vale gran cosa. Un histórico de doce
          escaneos mensuales vale oro. Es la curva de confianza la que
          habla: si se mantiene estable, todo va bien. Si sube, tienes una
          deriva. Esa lógica de evolución es más fiable que un valor
          absoluto.
        </p>

        <h2>Los límites del preventivo</h2>
        <p>
          Seamos honestos: un escaneo sonoro no detecta todo. Las averías
          electrónicas (centralita fallando, sensor muerto) no dejan firma
          audio. Las hidráulicas (circuito de frenos, dirección asistida)
          tampoco. Para esos casos, el OBD2 y las verificaciones visuales
          siguen siendo imprescindibles. El escaneo sonoro cubre las
          averías mecánicas y acústicas, que representan aproximadamente
          el 40&nbsp;% del total pero la mayoría de las más caras.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
