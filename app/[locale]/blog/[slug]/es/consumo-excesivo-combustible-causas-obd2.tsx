import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleESConsumoExcesivoCombustible() {
  const faq: FaqItem[] = [
    {
      q: "&iquest;A partir de que diferencia es anormal un consumo?",
      a: "Mas del 15&nbsp;% de desviación respecto al consumo anunciado (WLTP o fabricante), o mas del 20&nbsp;% respecto a su media habitual, es una señal. Si su coche consume normalmente 6&nbsp;L/100&nbsp;km y pasa a 7,5&nbsp;L sin cambios de uso, algo ha derivado. Las variaciones estacionales explican 5 a 10&nbsp;%, más allá hay que buscar.",
    },
    {
      q: "&iquest;Cual es la causa más frecuente de sobreconsumo?",
      a: "El sensor MAF (caudalimetro de aire) sucio. Envia un valor sesgado a la centralita que compensa enriqueciendo la mezcla. Limpieza con spray específico: 15&nbsp;EUR y 10 minutos. Si no basta, cambio: 80 a 250&nbsp;EUR. Tras el MAF estan las sondas lambda fatigadas y las presiones de combustible fuera de rango.",
    },
    {
      q: "&iquest;El estilo de conducción cuenta de verdad?",
      a: "Enormemente. Un pie pesado puede doblar el consumo en ciudad. Aceleraciones francas, frenadas bruscas y altas velocidades en autovia son los tres factores principales. A 130&nbsp;km/h se consume tipicamente 30&nbsp;% más que a 110. Un conductor atento ahorra fácilmente 1 a 2 litros a los 100&nbsp;km sin cambiar nada.",
    },
    {
      q: "&iquest;Como diagnosticar vía OBD2?",
      a: "Los valores clave: short term fuel trim (STFT) y long term fuel trim (LTFT). Normal entre -5&nbsp;% y +5&nbsp;%. Más allá de +10&nbsp;% duraderamente, la centralita enriquece para compensar una toma de aire o un sensor que lee bajo. Más allá de +20&nbsp;% es crítico. Mire también el valor MAF en g/s a distintos regimenes y compare con los valores esperados.",
    },
    {
      q: "&iquest;Puede un cambio de aceite reducir el consumo?",
      a: "Moderadamente, 1 a 3&nbsp;%. Un aceite demasiado viejo aumenta las fricciones internas. Si ha superado el intervalo en mucho, hagalo, ganara algunas décimas. No cuente con ello para compensar una deriva grande &mdash; si el consumo ha dado un salto, busque en otro lado.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="es"
        title="Consumo excesivo de combustible: causas y diagnóstico OBD2"
        date="2026-04-15"
        author="AutoDiag EU"
        readingTime={10}
        category="Diagnostico"
      >
        <p>
          Cuando el consumo sube sin razón aparente, rara vez es una
          fatalidad. En el 80&nbsp;% de los casos, un diagnóstico OBD2
          metódico encuentra la causa en menos de una hora. Esta guía le
          da la checklist exacta para identificar al culpable, de causas
          benignas a averías mas serias, con las horquillas de precio de
          cada intervención.
        </p>

        <h2>Verificar primero lo que cuesta cero</h2>
        <p>
          Antes de sacar el OBD2, elimine falsas alarmas. Presión de
          neumáticos: un subinflado de 0,5&nbsp;bar aumenta el consumo
          3 a 5&nbsp;%. Filtro de aire: un filtro colmatado puede costar
          0,3 a 0,5 litros a los cien. Barras o cofre de techo: hasta
          1,5 litros mas en autovia. Gasolina de mala calidad o mezcla
          con E85 no prevista: ocurre más de lo que se cree. Condiciones
          meteorológicas: invierno, frío y neumáticos de nieve añaden
          naturalmente 0,5 a 1 litro.
        </p>

        <h2>El escaneo OBD2: fuel trims ante todo</h2>
        <p>
          Los fuel trims son los indicadores mas elocuentes. STFT (short
          term) es la corrección instantánea, LTFT (long term) es la
          media aprendida. Normalmente ambos entre -5&nbsp;% y +5&nbsp;%.
          Si LTFT supera +10&nbsp;% duraderamente, la centralita
          enriquece. Busque: toma de aire no medida (manguito, colector,
          junta de admisión), MAF que lee bajo, sonda lambda aguas
          arriba fatigada, presión de combustible baja. Vea el código{" "}
          <Link href="/es/codes/p0171">P0171</Link>.
        </p>

        <h2>MAF y MAP: los sensores de medida de aire</h2>
        <p>
          El sensor MAF (caudalimetro másico) o MAP (presión de admisión)
          índica a la centralita la cantidad de aire que entra al motor.
          Si miente, la mezcla es falsa. Un MAF sucio subestima el
          caudal, la centralita aplica menos combustible, luego escucha
          las lambdas y corrige enriqueciendo. Resultado: LTFT alto,
          consumo al alza. Limpieza con spray dedicado: 15&nbsp;EUR y 10
          minutos. Un MAF con más de 200000&nbsp;km merece cambio aun tras
          limpieza.
        </p>

        <h2>Sondas lambda: el relevo de la regulación</h2>
        <p>
          La sonda aguas arriba pilota la regulación de la mezcla cada
          segundo. Una sonda fatigada (más de 150000&nbsp;km) reacciona
          lenta, la centralita regula peor, el consumo deriva. El
          cambio cuesta 80 a 200&nbsp;EUR la pieza mas mano de obra. Las
          universales (NTK, Bosch) son igual de eficaces que las del
          fabricante a mitad de precio. Vea{" "}
          
            el coste reparación catalizador P0420
          
          .
        </p>

        <h2>Inyectores cansados o sucios</h2>
        <p>
          En diesel, los inyectores gotean ligeramente con la edad y
          envian mas combustible del previsto. En gasolina, pueden
          ensuciarse y pulverizar peor. En ambos casos, el consumo sube.
          Una limpieza en banco (50 a 100&nbsp;EUR por inyector) suele
          devolver su aplomo a los inyectores gasolina. Para diesel, el
          test de caudal de retorno identifica directamente los
          inyectores culpables.
        </p>

        <h2>EGR y sistemas de descontaminacion</h2>
        <p>
          Una válvula EGR bloqueada abierta diluye el aire admitido y
          sube el consumo. Una EGR bloqueada cerrada satura los NOx
          pero no afecta el consumo. Un FAP colmatado aumenta la
          contrapresion de escape y por tanto el trabajo del motor:
          consumo al alza notable. Un diagnóstico OBD2 lee las
          posiciones EGR y las derivas, pero solo una prueba de carretera
          confirma.
        </p>

        <h2>Neumáticos, frenos y tren rodante</h2>
        <p>
          Una pinza agarrotada que deja la pastilla rozando el disco
          crea resistencia permanente &mdash; calor excesivo en un
          lado, desgaste desigual, consumo al alza. Un rodamiento muy
          fatigado también produce resistencia al rodadura. Neumáticos
          de nieve dejados en verano suben el consumo en 0,5 litros.
          Vea{" "}
          
          detectar un ruido de rodamiento
          
          .
        </p>

        <h2>Estilo de conducción: el factor número uno</h2>
        <p>
          Antes de buscar una avería, pregunter por sus hábitos. &iquest;Ha
          cambiado de trayecto? &iquest;De condiciones? &iquest;Hace mas
          trayectos cortos? La eco-conducción ahorra fácilmente un
          15&nbsp;% en el mismo vehículo. Anticipar, levantar el pie a
          tiempo, rodar a 110 en vez de 130, apagar el motor parado
          largo rato, todo eso acumulado hace una diferencia real.
        </p>

        <h2>Cuando acudir al profesional</h2>
        <p>
          Si tras verificar los puntos anteriores el consumo sigue
          anormal, una visita a un mecánico con herramienta avanzada
          permite leer modos del fabricante y acceder a parámetros que
          el OBD2 estandar no expone. Cuente 50 a 100&nbsp;EUR por un
          diagnóstico motor serio, rentable en la factura de combustible
          ahorrada los meses siguientes.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
