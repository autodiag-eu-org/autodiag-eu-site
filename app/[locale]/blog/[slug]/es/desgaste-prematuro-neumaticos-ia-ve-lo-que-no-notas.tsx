import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleESDesgastePrematuroNeumaticos() {
  const faq: FaqItem[] = [
    {
      q: "&iquest;Como saber si mis neumáticos se desgastan de forma anormal?",
      a: "Mira el perfil de la banda: si el centro esta mas gastado que los bordes, es sobreinflado. Si los hombros estan mas gastados que el centro, es subinflado crónico. Si el interior esta liso y el exterior intacto, es problema de alineación o de caída. La visión IA reconoce esos cinco patrones en una foto.",
    },
    {
      q: "&iquest;Un neumático que se gasta de un solo lado es siempre un problema mecánico?",
      a: "Casi siempre. Un desgaste unilateral significa que el ángulo de contacto no es recto: caída negativa excesiva, silentblocks de brazo cansados, rótula de dirección con holgura, o un muelle hundido.",
    },
    {
      q: "&iquest;Que es el cupping y como reconocerlo?",
      a: "El cupping, o desgaste en ondas, da aspecto de olitas en la banda. También se siente al conducir: zumbido regular que sube con la velocidad. Es la firma de un amortiguador cansado que deja rebotar la rueda.",
    },
    {
      q: "&iquest;Cada cuanto revisar el desgaste de los neumáticos?",
      a: "Una foto por neumático cada dos meses basta para seguir la evolución. Diez segundos por rueda, cuarenta en total. La IA compara las fotos sucesivas y avisa en cuanto el perfil cambia de naturaleza.",
    },
    {
      q: "&iquest;Un neumático gastado a 1,8&nbsp;mm hay que cambiarlo ya?",
      a: "El límite legal en Europa es 1,6&nbsp;mm, pero el rendimiento en frenada en mojado cae desde 3&nbsp;mm. A 1,8&nbsp;mm estas en zona roja: pide tus neumáticos la semana siguiente. La IA mide la profundidad residual con una tolerancia de mas menos 0,3&nbsp;mm.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="es"
        title="Desgaste prematuro de neumáticos: la IA ve lo que tu no notas"
        date="2026-04-13"
        author="AutoDiag EU"
        readingTime={10}
        category="Diagnostico visual"
      >
        <p>
          Un neumático no es solo una envoltura negra. Es un diario de a
          bordo que cuenta, foto tras foto, lo que tu coche vive
          realmente. Cada patrón de desgaste es la firma de un problema
          mecánico preciso, y la mayor parte del tiempo el propietario no
          ve nada hasta el día en que la ITV rechaza el vehículo. La
          visión IA de AutoDiag EU lee ese diario por ti. Tomas una foto
          de la banda, ella identifica el patrón, te dice de donde viene.
        </p>

        <h2>Cinco patrones, cinco causas</h2>
        <p>
          En el 90&nbsp;% de los casos de desgaste anormal, se cae en
          cinco familias. Desgaste central: sobreinflado, el contacto se
          concentra en el centro. Desgaste de hombros: subinflado
          permanente, los flancos se aplastan. Desgaste interno marcado:
          caída negativa excesiva o convergencia cerrada tras un golpe de
          bordillo. Desgaste externo: convergencia abierta o rótula de
          brazo cansada. Cupping: amortiguador cansado que deja rebotar la
          rueda.
        </p>

        <h2>Lo que la foto capta y el ojo ignora</h2>
        <p>
          Toma una foto perpendicular a la banda, con buena iluminación.
          La IA hace tres cosas que tu no haces. Primera, mide la
          profundidad residual en cada surco con precisión de tres
          décimas de milímetro. Segunda, compara la profundidad interna y
          externa. Tercera, detecta el inicio del cupping mucho antes de
          que oigas el zumbido en la cabina.
        </p>

        <h2>La historia de la caída mal ajustada</h2>
        <p>
          Un caso concreto: un Peugeot 308 que golpeo un bordillo hace
          cuatro meses. El conductor no penso en revisar la geometría
          porque el coche iba recto. Cuatro meses después, el neumático
          delantero izquierdo esta liso en el interior y casi nuevo en el
          exterior. La foto de visión IA detecta una diferencia de
          2,4&nbsp;mm entre los dos bordes, estima la caída en menos de
          dos grados y alerta inmediatamente. Coste: 80&nbsp;EUR de
          geometría y un neumático a 120&nbsp;EUR.
        </p>

        <h2>El vínculo con la suspensión</h2>
        <p>
          El cupping merece su sección. Es el reconocimiento de que la
          suspensión ya no amortigua correctamente: la rueda rebota, el
          neumático roza irregularmente. Si ves cupping, el problema no
          es el neumático, es el amortiguador. Cambiar el neumático sin
          tocar la suspensión es garantizar que el nuevo reproducira el
          mismo patrón en seis meses. La visión IA hace el vínculo
          automáticamente. Puedes cruzar con una escucha de{" "}
          
          ruido de suspensión
          
          .
        </p>

        <h2>El timing que lo cambia todo</h2>
        <p>
          Un neumático se juega a dos semanas en el momento de la{" "}
          
            ITV
          
          . Si pasas la ITV con neumáticos a 1,8&nbsp;mm, tienes una
          reinspeccion casi asegurada. Con la visión IA puedes anticipar
          dos meses antes, pedir el tren de neumáticos cuando encuentras
          los mejores precios, y llegar a la ITV tranquilo. Un tren
          completo medio en 205/55 R16 cuesta entre 380 y 520&nbsp;EUR
          según marca.
        </p>

        <h2>Lo que la IA no puede ver</h2>
        <p>
          La foto no detecta las hernias internas, los hilos de carcasa
          roídos por la humedad ni las grietas finas del flanco. Para eso
          queda obligatoria una inspección táctil una vez al año, de
          preferencia al cambiar de temporada.
        </p>

        <h2>La rutina recomendada</h2>
        <p>
          Cada dos meses, toma cuatro fotos: una por neumático,
          perpendicular a la banda, siempre en el mismo punto. El
          histórico se muestra en gráfico en la aplicación y ves la curva
          de profundidad residual bajar. Cuando una rueda se queda atrás,
          llega el aviso. Intervienes antes de que el problema se
          propague.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
