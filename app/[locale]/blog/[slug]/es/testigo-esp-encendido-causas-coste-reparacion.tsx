import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleESTestigoESP() {
  const faq: FaqItem[] = [
    {
      q: "&iquest;Se puede conducir con el testigo ESP encendido?",
      a: "Si, pero sin las asistencias electrónicas de estabilidad. La frenada clásica y las asistencias básicas siguen funcionando. Reduzca la velocidad, evite maniobras bruscas y repare rápido. En condiciones húmedas, con hielo o en curva cerrada, la ausencia de ESP aumenta significativamente el riesgo de perdida de control.",
    },
    {
      q: "&iquest;Cual es la diferencia entre ESP y ABS?",
      a: "El ABS impide el bloqueo de las ruedas al frenar. El ESP (control de trayectoria) corrige una perdida de trayectoria frenando selectivamente una o varias ruedas y reduciendo el par motor. ESP y ABS comparten algunos sensores (velocidad de rueda), por lo que un fallo común puede encender ambos testigos. El ESP usa además un sensor de guiñada y un sensor de ángulo de volante.",
    },
    {
      q: "&iquest;Cuanto cuesta una reparación del ESP?",
      a: "Sensor de velocidad de rueda: 80 a 200 euros la pieza mas mano de obra. Sensor de guiñada: 250 a 450 euros. Sensor de ángulo de volante: 150 a 400 euros. Bloque hidráulico ESP completo: 600 a 1800 euros. Interruptor de luces de freno (causa frecuente descuidada): 30 a 100 euros. Identifique con precisión la causa antes de pedir la pieza.",
    },
    {
      q: "&iquest;Puede encenderse el testigo ESP sin fallo real?",
      a: "Si, en algunos casos benignos. Una batería débil puede desencadenar un fallo transitorio. Un desmontaje reciente de neumático puede desadaptar temporalmente un sensor de velocidad. Una desactivacion manual vía el botón ESP OFF enciende un testigo diferente. Puede ser necesario un reaprendizaje del sensor de ángulo de volante tras sustituir una rótula.",
    },
    {
      q: "&iquest;Que códigos OBD2 suelen acompañar a un testigo ESP?",
      a: "Los códigos C0035 a C0050 para los sensores de velocidad de rueda, C0196 para el sensor de ángulo de volante, C0265 para el bloque hidráulico ESP, C0710 para el sensor de guiñada. Un escaneo OBD2 con acceso a los módulos de chasis (no solo motor) es necesario para leerlos &mdash; no todos los escaneres de consumo lo permiten.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="es"
        title="Testigo ESP encendido: causas, diagnóstico y coste de reparación"
        date="2026-04-15"
        author="AutoDiag EU"
        readingTime={9}
        category="Diagnostico"
      >
        <p>
          El testigo ESP, ese pequeño triángulo o ese coche derrapando
          en su cuadro de mandos, preocupa con razón. Senala que la
          estabilidad electrónica esta desactivada, parcial o
          totalmente. A diferencia del testigo motor que puede quedarse
          encendido meses sin drama, el testigo ESP debe tratarse
          rápidamente: afecta directamente a la seguridad activa del
          vehículo.
        </p>

        <h2>Lo que es realmente el ESP</h2>
        <p>
          ESP significa Electronic Stability Program. Es un sistema que
          compara permanentemente la trayectoria deseada por el
          conductor (ángulo de volante, aceleración del pedal) con la
          trayectoria real (sensor de guiñada, velocidades de rueda).
          En caso de desviación, frena selectivamente una o varias
          ruedas y reduce el par motor para devolver el vehículo a la
          trayectoria. Es obligatorio en todos los coches nuevos
          vendidos en Europa desde 2014.
        </p>

        <h2>Causa 1: sensor de velocidad de rueda</h2>
        <p>
          Es la causa más frecuente, alrededor del 40&nbsp;% de los
          casos. El sensor lee un blanco dentado en el buje. Se ensucia
          con depositos de freno, se rompe por golpe, o simplemente
          envejece. La sustitución cuesta 80 a 200 euros la pieza, mas
          60 a 120 euros de mano de obra. Un código C0035 (rueda
          delantera izquierda) o C0040 (delantera derecha) identifica la
          rueda afectada.
        </p>

        <h2>Causa 2: sensor de ángulo de volante desadaptado</h2>
        <p>
          Tras un cambio de rótula, una alineación mal hecha o un
          impacto, el sensor de ángulo de volante puede perder su cero.
          El ESP detecta la incoherencia y se desactiva por seguridad.
          La solución: un reaprendizaje en taller con una herramienta
          de diagnóstico, generalmente 30 a 60 euros. Si el sensor esta
          averiado, sustitución entre 150 y 400 euros.
        </p>

        <h2>Causa 3: sensor de guiñada y acelerometro</h2>
        <p>
          Ubicado bajo el asiento o en la consola central, este sensor
          mide las rotaciones alrededor del eje vertical y las
          aceleraciones transversales. Cuando falla, el ESP ya no tiene
          referencia de trayectoria y se desactiva. Sustitución 250 a
          450 euros con codificación.
        </p>

        <h2>Causa 4: interruptor de luces de freno defectuoso</h2>
        <p>
          Causa a menudo ignorada. El interruptor de luces de freno bajo
          el pedal informa al ESP de que esta frenando. Cuando envia una
          señal incoherente (por ejemplo encendido permanentemente), el
          ESP entra en fallo. Sustitución rápida 30 a 100 euros, una
          ganga comparado con las otras causas.
        </p>

        <h2>Causa 5: bloque hidráulico ESP</h2>
        <p>
          El bloque hidráulico ESP contiene las electrovalvulas que
          frenan selectivamente cada rueda. Cuando falla, es la
          reparación más cara: 600 a 1800 euros la pieza mas 150 a 300
          euros de mano de obra y codificación. Las reparaciones
          electrónicas especializadas (unos 400 euros) son una
          alternativa viable en algunos modelos.
        </p>

        <h2>Escaneo OBD2 y códigos de chasis</h2>
        <p>
          A diferencia de los códigos motor, los códigos de chasis
          empiezan por C. No son accesibles a todos los escaneres de
          consumo. Se necesita una herramienta que dialogue con el
          módulo ABS ESP en el bus CAN de chasis. Una vez identificado
          el código, la causa casi siempre esta clara. Ver{" "}
          
            como leer códigos OBD2 con un teléfono
          
          .
        </p>

        <h2>Como evitar el problema</h2>
        <p>
          Primera regla: nunca lavar con karcher a presión directa los
          sensores de rueda, puede arrancarlos o hacer subir agua al
          conector. Segunda regla: un mantenimiento serio de las
          pastillas y discos evita el ensuciamiento de los sensores por
          limaduras. Tercera regla: un control visual regular de los
          cableados bajo el vehículo detecta roedores y rozamientos
          prematuros. Ver{" "}
          
            el checkup visual en 5 puntos
          
          .
        </p>

        <h2>&iquest;Y si vuelve después de reparar?</h2>
        <p>
          Un testigo ESP que vuelve tras sustituir el sensor debe hacer
          sospechar un problema de cableado (hilo cortado en el ramal,
          conector oxidado) o un módulo ABS defectuoso que sigue
          emitiendo errores pese al nuevo sensor. El diagnóstico debe
          entonces profundizarse en un especialista, sobre todo en
          coches alemanés donde los códigos secundarios son mas
          dificiles de interpretar. Ver también{" "}
          
            testigo de aceite encendido: rodar o parar
          
          .
        </p>
      </ArticleLayoutV2>
    </>
  );
}
