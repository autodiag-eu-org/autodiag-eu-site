import Link from "next/link";
import { ArticleLayout } from "../_shared/ArticleLayout";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleESPrepararITV2026() {
  const faq: FaqItem[] = [
    {
      q: "¿Cada cuánto hay que pasar la ITV en España?",
      a: "Los coches nuevos pasan la primera ITV a los 4 años. Luego cada 2 años hasta los 10 años, y después cada año. Taxis y vehículos profesionales tienen intervalos más cortos. La pegatina de la ITV anterior indica la fecha límite.",
    },
    {
      q: "¿Cuánto cuesta la ITV 2026 en España?",
      a: "Entre 35 y 60 EUR según comunidad autónoma. Madrid y Barcelona son las más caras, Andalucía y Extremadura más baratas. Una segunda pasada tras un rechazo cuesta entre 5 y 15 EUR extra si se hace en los 2 meses siguientes.",
    },
    {
      q: "¿Qué pasa si el testigo del motor está encendido en la ITV?",
      a: "Desde 2018, un testigo MIL (malfunción del motor) encendido es causa de defecto grave y rechazo inmediato. El inspector lee también los códigos almacenados. Borrarlos justo antes no funciona: los monitores de preparación quedan incompletos y el inspector lo detecta.",
    },
    {
      q: "¿Cuánto tiempo tengo para la segunda pasada?",
      a: "Tienes 2 meses desde la primera inspección para volver con los defectos corregidos. Si te pasas, debes hacer una ITV completa nueva con tarifa completa. Con defecto grave no puedes circular salvo para ir al taller o a la ITV.",
    },
    {
      q: "¿Puede AutoDiag EU reemplazar la ITV oficial?",
      a: "No, la ITV debe hacerla siempre una estación autorizada. AutoDiag EU es una herramienta de preparación: lectura de códigos, datos en tiempo real, escaneo de audio del motor. Así evitas sorpresas desagradables en la estación.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayout
        locale="es"
        title="Preparar la ITV 2026: guía completa"
        date="2026-04-10"
        author="AutoDiag EU"
        readingTime={10}
        category="Guía ITV"
      >
        <p>
          Cada 2 años (o cada año si tu coche tiene más de 10) toca pasar la
          Inspección Técnica de Vehículos. En España, cerca del 20 por
          ciento de los coches son rechazados en la primera pasada. La buena
          noticia: la mitad de esos rechazos se pueden evitar con una
          preparación estructurada. Esta es la checklist actualizada para
          2026, con los puntos críticos en España.
        </p>

        <h2>La ITV en España 2026</h2>
        <p>
          La ITV es obligatoria y la gestionan estaciones autorizadas por
          las comunidades autónomas. Las tarifas varían entre 35 y 60 EUR
          según la región. Los defectos se clasifican en tres niveles:
          leves (se corrigen sin nueva ITV), graves (rechazo, 2 meses para
          reparar, tarifa reducida segunda pasada) y muy graves (rechazo y
          prohibición de circular salvo al taller). Los tres motivos más
          habituales de rechazo son las luces, las emisiones y la
          suspensión.
        </p>

        <h2>Paso 1: Prediagnóstico OBD &mdash; el test más importante</h2>
        <p>
          Cuatro semanas antes de la cita: conecta un adaptador ELM327 al
          puerto OBD2 y lanza AutoDiag EU. Verifica tres cosas: códigos de
          avería activos, monitores de preparación (readiness) y datos de
          lambda. Cualquier código debe resolverse ANTES del test &mdash;
          no solo borrado. Candidatos frecuentes:{" "}
          <Link href="/es/codes/p0420">P0420</Link>,{" "}
          <Link href="/es/codes/p0171">P0171</Link> y{" "}
          <Link href="/es/codes/p0128">P0128</Link>. Si borras un código,
          conduce al menos 200 km para que los monitores vuelvan a estado
          &laquo;listo&raquo;.
        </p>

        <h2>Paso 2: Emisiones y filtro de partículas diésel</h2>
        <p>
          En 2026, el control de emisiones diésel es más estricto en España.
          Un filtro de partículas saturado provoca casi siempre rechazo.
          Antes del test: 30 minutos de autovía a entre 2500 y 3000 rpm
          para provocar una regeneración. Con AutoDiag EU puedes leer en
          tiempo real el nivel de hollín del DPF. Si supera el 70 por
          ciento, hay que actuar. Gasolinas: calentar el catalizador
          durante al menos 20 minutos antes del test.
        </p>

        <h2>Paso 3: Frenos, dirección y suspensión</h2>
        <p>
          Tras las luces, frenos y suspensión son las causas más frecuentes
          de rechazo. El banco de rodillos mide la eficacia de frenado
          (mínimo 50 por ciento para freno de servicio). Comprueba:
          pastillas (indicador de desgaste), discos (surcos visibles),
          líquido de frenos (DOT4 cada 2 años). En la suspensión:
          rótulas gastadas, bieletas rotas, amortiguadores con fugas.
          Precios 2026 en España: pastillas 70 a 130 EUR por eje,
          amortiguadores 150 a 350 EUR el par.
        </p>

        <h2>Paso 4: Luces y visión</h2>
        <p>
          Causa número uno de rechazos en España (cerca del 22 por ciento).
          Comprueba cada luz: cortas, largas, posición, freno,
          intermitentes, marcha atrás, antiniebla, matrícula. El
          reglaje de faros es crítico: un desnivel excesivo provoca
          rechazo. Para vehículos con xenón o LED, debe funcionar el
          corrector automático. Limpiaparabrisas en buen estado, grietas en
          el parabrisas mayores de 10 mm en la zona del conductor =
          rechazo.
        </p>

        <h2>Paso 5: Neumáticos y carrocería</h2>
        <p>
          Profundidad mínima legal 1,6 mm, pero los inspectores prefieren
          ver 2 mm. Desgaste desigual indica problemas de dirección o
          amortiguación. Deformaciones o cortes en los flancos = rechazo
          directo. En carrocería, la corrosión en elementos estructurales
          (faldones, largueros) es peligrosa sobre todo en coches de más
          de 10 años.
        </p>

        <h2>Paso 6: Calendario ideal de preparación</h2>
        <ul>
          <li>
            <strong>4 semanas antes:</strong> escaneo OBD con AutoDiag EU,
            buscar causas de los códigos, escuchar si hay ruidos extraños.
          </li>
          <li>
            <strong>3 semanas antes:</strong> reparaciones en el taller.
          </li>
          <li>
            <strong>2 semanas antes:</strong> luces, limpiaparabrisas,
            profundidad de neumáticos.
          </li>
          <li>
            <strong>1 semana antes:</strong> niveles (líquido de frenos,
            refrigerante, lavaparabrisas, aceite). Segundo escaneo OBD para
            confirmar.
          </li>
          <li>
            <strong>El día de la cita:</strong> 30 minutos de autovía,
            vehículo limpio, papeles del coche y último informe de ITV.
          </li>
        </ul>

        <h2>Conclusión</h2>
        <p>
          La ITV no tiene por qué ser un quebradero de cabeza. Empezando
          4 semanas antes con un escaneo OBD, resolviendo los códigos más
          comunes, forzando la regeneración del DPF y revisando las luces,
          apruebas la ITV 2026 a la primera. AutoDiag EU es tu herramienta
          de preparación gratuita &mdash; no sustituye a la ITV, pero es la
          mejor manera de evitar segundas pasadas costosas.
        </p>
      </ArticleLayout>
    </>
  );
}
