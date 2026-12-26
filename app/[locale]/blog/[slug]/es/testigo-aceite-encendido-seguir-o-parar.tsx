import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleESTestigoAceite() {
  const faq: FaqItem[] = [
    {
      q: "¿Rojo o naranja? ¿Cómo distinguir los dos testigos de aceite?",
      a: "ROJO: aceitera roja o icono con texto STOP &mdash; es una alerta de presión de aceite. Debes parar inmediatamente, apagar el motor y no volver a arrancar antes de comprobar. NARANJA: nivel de aceite bajo o aviso de cambio de aceite, según el coche. Comprueba el nivel con la varilla el mismo día y rellena si hace falta; después puedes ir al taller.",
    },
    {
      q: "¿Cuánto tiempo puedo rodar con el testigo rojo encendido?",
      a: "Cero minutos. Cada segundo de rotación sin presión de aceite destruye los cojinetes, la culata y los pistones. El motor puede romperse en menos de 30 segundos en caso de rotura total del circuito. Apaga inmediatamente, deja enfriar, comprueba el nivel y si está bien, llama a la grúa.",
    },
    {
      q: "¿Qué pasa si el nivel está bien pero el testigo sigue encendido?",
      a: "Es una situación grave. Significa que el circuito no presuriza: bomba de aceite fallando, colador obstruido, válvula reguladora agarrotada o presión real anormal. También puede ser el sensor defectuoso. No corras el riesgo de circular para comprobar &mdash; llama a la grúa y diagnóstica. Reparar una bomba cuesta 200 a 600&nbsp;EUR, reparar un motor roto cuesta 10 a 30 veces más.",
    },
    {
      q: "¿Con qué frecuencia revisar el nivel de aceite?",
      a: "Una vez al mes como mínimo, una vez por semana si el coche consume. Motor frío, en llano, esperar 5 minutos tras apagar para que el aceite baje. El nivel debe estar entre min y máx. Una diferencia mayor de 1 litro entre dos controles mensuales es anormal.",
    },
    {
      q: "¿Se puede poner un aceite diferente en emergencia?",
      a: "Sí, mejor un aceite algo distinto que nada. Respeta si puedes la viscosidad (por ejemplo 5W30 preferible) pero no bloquees la situación por una marca. Tras ese relleno de emergencia, haz un cambio completo a la siguiente intervención.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="es"
        title="Testigo de aceite encendido: ¿seguir o parar inmediatamente?"
        date="2026-04-15"
        author="AutoDiag EU"
        readingTime={9}
        category="Diagnostico"
      >
        <p>
          El testigo de aceite es el único testigo en el que la reacción
          correcta depende enteramente de su color. Confundir el rojo y
          el naranja puede costar entre 5000 y 15&nbsp;000&nbsp;EUR de
          reparación, o incluso la pérdida total del motor. Esta guía te
          enseña a distinguirlos en dos segundos y a reaccionar
          correctamente en cada caso.
        </p>

        <h2>Testigo rojo: parada inmediata obligatoria</h2>
        <p>
          El testigo rojo muestra una aceitera roja o un icono con la
          palabra STOP. Significa que la presión de aceite es
          insuficiente para lubricar correctamente el motor. Puede venir
          de nivel muy bajo, bomba fallando, colador obstruido o sensor
          defectuoso. En los tres primeros casos, cada segundo cuenta.
          Los cojinetes de cigueenal y árbol de levas funcionan sobre un
          film de aceite de unas diez micras. Sin ese film, el metal roza
          el metal y las piezas se destruyen en pocas decenas de
          segundos.
        </p>

        <h2>El procedimiento de emergencia en 5 pasos</h2>
        <p>
          Paso 1: poner intermitente, detenerse al arcén con seguridad.
          Paso 2: apagar el motor inmediatamente. Paso 3: dejar enfriar 5
          a 10 minutos. Paso 4: comprobar el nivel con la varilla. Paso
          5: si el nivel está bajo el mínimo, añadir aceite hasta el
          máximo y rearrancar brevemente para ver si el testigo se apaga.
          Si sí, circula prudentemente al taller. Si no, o si el nivel ya
          estaba bien, llama a la grúa.
        </p>

        <h2>Testigo naranja: comprueba el nivel el mismo día</h2>
        <p>
          El testigo naranja dice una de estas dos cosas, según el coche: el nivel de aceite está bajo o se acerca el cambio de aceite (a menudo con el texto OIL CHANGE o SERVICE). Empieza, pues, por la varilla: si el nivel está bajo, rellena antes de seguir. Si está bien, es un aviso de cambio de aceite y puedes pedir cita en las semanas siguientes. El cambio de aceite cuesta en general entre 60 y
          150&nbsp;EUR para un coche corriente.
        </p>

        <h2>Causas típicas del testigo rojo</h2>
        <p>
          Nivel muy bajo: la consecuencia más frecuente, a menudo por
          consumo progresivo desatendido. Bomba de aceite cansada: 200 a
          600&nbsp;EUR de sustitución. Colador obstruido por depósitos o
          calamina. Sensor de presión defectuoso: 40 a 150&nbsp;EUR, el
          escenario más tranquilizador. Válvula reguladora agarrotada:
          150 a 400&nbsp;EUR.
        </p>

        <h2>Consecuencias de rodar prolongado sin presión</h2>
        <p>
          Tras 30 segundos: inicio de gripado de cojinetes. Tras 2
          minutos: rayado de cilindros. Tras 5 minutos: rotura de biela
          probable. Los daños son irreversibles. Lo que era una bomba de
          400&nbsp;EUR se convierte en un motor de 5000&nbsp;EUR mínimo,
          a veces más.
        </p>

        <h2>El consumo de aceite, señal previa</h2>
        <p>
          Un coche que consume más de medio litro a los 1000&nbsp;km te
          está diciendo algo. Causas frecuentes: segmentos de pistón
          gastados, retenes de válvula, turbo que pierde a la admisión,
          junta de culata naciente.
        </p>

        <h2>Prevención activa</h2>
        <p>
          Respeta los intervalos de cambio del fabricante. Usa un aceite
          conforme a las especificaciones (ACEA, API, aprobaciones del
          fabricante). Revisa el nivel al menos una vez al mes, más en
          viaje largo. Guarda un bidón en el maletero. Ver también{" "}
          
            testigo de motor encendido: que hacer
          
          .
        </p>

        <h2>Caso particular: testigo en el arranque</h2>
        <p>
          Muchos coches encienden todos los testigos 2 segundos al
          arrancar para probar bombillas. El testigo de aceite rojo se
          apaga en cuanto el motor gira. Si sigue encendido más de 3
          segundos después del arranque, trátalo como un testigo activo.
        </p>

        <h2>El reflejo que salva</h2>
        <p>
          Color rojo = parada inmediata. Color naranja = varilla el mismo día y luego cita. Si solo has de recordar una cosa de este artículo, esta
          es. Esta regla ha salvado más motores que cualquier tecnología
          de diagnóstico.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
