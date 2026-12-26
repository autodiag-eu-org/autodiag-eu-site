import { ArticleLayout } from "../_shared/ArticleLayout";

export function ArticleESPrepararITV() {
  return (
    <ArticleLayout
      locale="es"
      title="Preparar la ITV: la lista de comprobación completa"
      date="2026-03-10"
      author="AutoDiag EU"
      readingTime={9}
      category="Guía practica"
    >
      <p>
        La ITV (Inspección Técnica de Vehículos) es obligatoria en España
        &mdash; y en toda Europa. Sin embargo, cada año miles de coches son
        rechazados por defectos que podrían haberse detectado y corregido
        fácilmente antes de la cita. Según las estadísticas de las estaciones
        ITV, aproximadamente <strong>un 30% de los vehículos</strong> no
        supera la inspección a la primera. Y eso supone tiempo perdido, dinero
        extra y frustración innecesaria.
      </p>
      <p>
        En esta guía te damos la lista completa de puntos a revisar antes de
        llevar tu coche a la ITV, para que pases a la primera sin sorpresas.
      </p>

      <h2>La ITV por países</h2>
      <p>
        Aunque el principio es el mismo en toda Europa &mdash; verificar que
        tu coche cumple las normas de seguridad y emisiones &mdash; cada país
        tiene sus propias reglas:
      </p>
      <ul>
        <li>
          <strong>España (ITV)</strong> &mdash; Obligatoria a partir de los 4
          años, cada 2 años hasta los 10, y luego cada año. Coste:
          30&ndash;50&nbsp;&euro; según comunidad autónoma.
        </li>
        <li>
          <strong>Francia (CT)</strong> &mdash; Cada 2 años desde los 4 años
          del vehículo. Coste: 70&ndash;90&nbsp;&euro;.
        </li>
        <li>
          <strong>Alemania (TÜV)</strong> &mdash; A los 3 años, luego
          cada 2 años (HU + AU). Coste: 100&ndash;150&nbsp;&euro;.
        </li>
        <li>
          <strong>Suiza (MFK)</strong> &mdash; A los 5 años, luego a los
          3 años y después cada 2 años. Coste: 50&ndash;80 CHF.
        </li>
        <li>
          <strong>Portugal (IPO)</strong> &mdash; Régimen similar al español.
          Coste: 30&ndash;45&nbsp;&euro;.
        </li>
      </ul>

      <h2>La lista completa punto por punto</h2>

      <h3>1. Iluminación</h3>
      <p>
        Revisa todas las luces de tu coche: faros de cruce y carretera,
        intermitentes delanteros y traseros, luces de posición, luces de
        freno, luz de marcha atrás, luz de matrícula y antiniebla (si los
        tienes). Comprueba que no hay ninguna bombilla fundida, que los faros
        están bien alineados y que las ópticas no están demasiado
        amarillentas o rayadas. Un faro desalineado es motivo de rechazo.
      </p>

      <h3>2. Sistema de frenado</h3>
      <p>
        Las pastillas y discos de freno deben tener un grosor mínimo. Comprueba
        visualmente el desgaste de las pastillas a través de las llantas. El
        freno de mano debe inmovilizar el coche en pendiente. Si notas
        vibraciones al frenar, puede que tengas un disco alabeado. Revisa
        también el nivel del líquido de frenos &mdash; debe estar entre el
        mínimo y el máximo.
      </p>

      <h3>3. Emisiones</h3>
      <p>
        Este es uno de los puntos más críticos, especialmente en diésel. El
        inspector medirá las emisiones del escape (opacimetría en diésel,
        análisis de gases en gasolina). Si tu coche tiene filtro de
        partículas (FAP/DPF), asegúrate de que no está obstruido. Un viaje
        largo por autopista a buen régimen antes de la ITV ayuda a regenerar
        el filtro. Si tienes un código de avería activo relacionado con
        emisiones, la ITV será un rechazo seguro.
      </p>

      <h3>4. Neumáticos</h3>
      <p>
        La profundidad mínima legal del dibujo es de <strong>1,6 mm</strong>,
        pero se recomienda cambiarlos a partir de 3 mm. Comprueba que no hay
        cortes, deformaciones ni desgaste irregular. Los cuatro neumáticos
        deben ser del mismo tipo (no mezclar radiales con diagonales). Revisa
        también la presión según lo indicado en la ficha técnica.
      </p>

      <h3>5. Dirección y suspensión</h3>
      <p>
        La dirección no debe tener holguras excesivas. Si notas que el volante
        vibra a cierta velocidad o que el coche tira hacia un lado, puede que
        tengas un problema de alineación, rótulas desgastadas o amortiguadores
        vencidos. Los amortiguadores en mal estado son un motivo frecuente de
        rechazo: si el coche rebota más de una vez al empujar una esquina
        hacia abajo, probablemente necesitan cambio.
      </p>

      <h3>6. Visibilidad</h3>
      <p>
        El parabrisas no debe tener grietas en la zona de barrido del
        limpiaparabrisas. Las escobillas deben limpiar correctamente y el
        depósito del lavaparabrisas debe tener líquido. Los retrovisores
        deben estar completos y bien sujetos. Los cristales no pueden tener
        láminas tintadas no homologadas.
      </p>

      <h3>7. Estructura y carrocería</h3>
      <p>
        Revisa que no haya puntos de óxido perforante en los bajos, los
        pasos de rueda o las zonas estructurales. Las puertas deben abrir y
        cerrar correctamente. El capó y el maletero deben disponer de su
        sistema de retención. La matrícula debe ser legible y estar bien
        fijada.
      </p>

      <h3>8. Elementos de seguridad</h3>
      <p>
        Los cinturones de seguridad deben enrollarse y bloquear correctamente.
        El testigo del airbag no debe estar encendido en el salpicadero. El
        claxon debe funcionar. El asiento del conductor debe poder regularse
        y bloquearse. Si tu coche tiene sistema TPMS (sensor de presión de
        neumáticos), el testigo no debe estar encendido.
      </p>

      <h2>Cómo el OBD2 te ayuda a preparar la ITV</h2>
      <p>
        Con AutoDiag EU puedes hacer un pre-chequeo completo antes de ir a la
        ITV. La app lee todos los códigos de avería almacenados en la
        centralita y te indica cuáles son motivo de rechazo. También
        comprueba los <strong>monitores de preparación</strong> (readiness
        monitors) &mdash; si alguno no está listo, el inspector puede
        rechazar el vehículo. Además, puedes consultar los datos en tiempo
        real del motor para verificar que todo funciona dentro de los
        parámetros normales.
      </p>

      <h2>Calendario ideal de preparación</h2>
      <ul>
        <li><strong>2 semanas antes</strong> &mdash; Lectura OBD2 completa con AutoDiag EU. Repara cualquier código activo.</li>
        <li><strong>1 semana antes</strong> &mdash; Revisión visual completa: luces, neumáticos, líquidos, limpiaparabrisas.</li>
        <li><strong>3 días antes</strong> &mdash; Viaje largo por autopista (30 min a 3.000 RPM) para regenerar el FAP y completar los monitores.</li>
        <li><strong>El día anterior</strong> &mdash; Segunda lectura OBD2 para confirmar que todo está limpio.</li>
        <li><strong>El día de la ITV</strong> &mdash; Llega con el motor caliente (los monitores dan mejor lectura en caliente).</li>
      </ul>

      <h2>Los 5 motivos de rechazo más frecuentes</h2>
      <ol>
        <li><strong>Iluminación defectuosa</strong> &mdash; bombillas fundidas o faros desalineados (28% de los rechazos)</li>
        <li><strong>Emisiones fuera de norma</strong> &mdash; FAP obstruido, catalizador gastado, sonda lambda averiada (22%)</li>
        <li><strong>Frenos desgastados</strong> &mdash; pastillas al límite, discos alabeados, líquido bajo (18%)</li>
        <li><strong>Suspensión deteriorada</strong> &mdash; amortiguadores vencidos, rótulas con holgura (15%)</li>
        <li><strong>Neumáticos en mal estado</strong> &mdash; dibujo insuficiente, deformaciones, presión incorrecta (10%)</li>
      </ol>

      <h2>En resumen</h2>
      <p>
        Pasar la ITV a la primera no es cuestión de suerte &mdash; es cuestión
        de preparación. Con esta lista de comprobación y una lectura OBD2
        previa con AutoDiag EU, reduces drásticamente el riesgo de rechazo.
        Invierte 30 minutos en revisar tu coche antes de la cita y ahórrate
        el tiempo, el dinero y la frustración de tener que volver.
      </p>
    </ArticleLayout>
  );
}
