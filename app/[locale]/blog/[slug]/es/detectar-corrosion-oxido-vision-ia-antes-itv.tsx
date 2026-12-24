import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleESCorrosionVisionIA() {
  const faq: FaqItem[] = [
    {
      q: "&iquest;Diferencia entre óxido de superficie y óxido estructural?",
      a: "El óxido de superficie es oxidación marrón limitada a la capa mas externa del metal: se va cepillando y se repara con tratamiento antioxido. El óxido estructural ataca el espesor de la chapa, provoca perforaciones, fragiliza la pieza y es motivo de rechazo en ITV. La Visión IA clasifica en cuatro niveles para que sepa si tiene seis meses o ninguno.",
    },
    {
      q: "&iquest;Que zonas fotografiar con prioridad?",
      a: "El triángulo óxido de un coche europeo: bajos de puerta, pasos de rueda traseros, bajos del piso, travesero trasero, silentblocks de tren, y todos los puntos de fijación de la suspensión. Añada las tuberías de freno metálicas que bordean el chasis: un punto de corrosión sobre ellas implica rechazo inmediato.",
    },
    {
      q: "&iquest;Mi coche de 15 anos va a rechazar la ITV seguro?",
      a: "No, muchos vehículos de 15 a 20 anos pasan sin problema si la corrosión esta vigilada. El problema llega cuando se ignora. Un control Visión IA cada seis meses detecta la propagación pronto y permite tratamiento por 80 a 150&nbsp;EUR en vez de una reparación de carrocería por 600 a 1200&nbsp;EUR.",
    },
    {
      q: "&iquest;La pintura que burbujea es siempre signo de óxido activo?",
      a: "En el 95&nbsp;% de los casos, si. Una burbuja de pintura significa que debajo un punto de óxido se hincha y levanta la capa. La Visión IA detecta esas burbujas incluso muy pequeñas, a veces invisibles a simple vista, analizando variaciones de tono y reflejo en la superficie pintada.",
    },
    {
      q: "&iquest;Puedo tratar yo mismo la corrosión detectada?",
      a: "Para óxido nivel 1 (superficial), si: cepillado, convertidor de óxido, pintura antioxido, 40&nbsp;EUR de materiales. Para niveles 2 y superiores, o si la zona es estructural (larguero, punto de suspensión), la reparación debe hacerla un chapista competente.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="es"
        title="Detectar corrosión con Visión IA antes de la ITV"
        date="2026-04-13"
        author="AutoDiag EU"
        readingTime={9}
        category="Prevencion"
      >
        <p>
          El óxido es el asesino silencioso de los vehículos europeos.
          En Francia, Alemania, Bélgica o Suiza, el invierno y la sal
          de carreteras trabajan sus bajos mientras rueda. Un punto de
          óxido del tamaño de una moneda de dos euros puede convertirse,
          en dieciocho meses sin acción, en una perforación que rechaza
          su vehículo en ITV. La Visión IA de AutoDiag EU identifica
          esos comienzos de corrosión mucho antes de que sean
          irreversibles.
        </p>

        <h2>Por que detectar pronto lo cambia todo</h2>
        <p>
          El mecanismo del óxido es exponencial. Un primer punto de
          oxidación crea microporosidad que retiene humedad, que
          extiende la corrosión, que ampla la porosidad. En seis meses,
          dobla la superficie afectada. En dieciocho meses pasa de
          óxido superficial (tratable con 80&nbsp;EUR de productos) a
          óxido estructural (soldadura y corte, 400 a 1500&nbsp;EUR).
          Cuando lo ve a simple vista al cerrar el maletero, ya es
          tarde. La Visión IA ve los primeros puntos cuando aun miden
          milímetros.
        </p>

        <h2>El triángulo del óxido</h2>
        <p>
          No todos los coches se oxidan en los mismos sitios. Pero
          nueve de cada diez tienen las mismas zonas sensibles. Los
          bajos de puerta primero, donde la sal proyectada por las
          ruedas se estanca. Los pasos de rueda traseros, donde la
          humedad queda atrapada tras los pasos de plástico. Los bajos
          entre traveseros, donde la condensación no se seca. Los
          puntos de fijación de los trenes rodantes, que combinan
          vibraciones y humedad. Por último, las tuberías de freno
          metálicas, la pesadilla de la ITV: un punto de corrosión
          profunda sobre una tubería de freno implica rechazo
          inmediato y prohibición de circular.
        </p>

        <h2>Cuatro niveles, cuatro decisiones</h2>
        <p>
          El modelo Visión IA clasifica cada foto en cuatro niveles.
          Nivel 1, óxido superficial: mancha marrón, sin hinchazón,
          tratamiento en casa por 40 a 80&nbsp;EUR. Nivel 2, óxido
          activo con hinchazón: pintura burbujea, empieza a despegarse,
          tratamiento en chapista en 6 meses por 150 a 300&nbsp;EUR.
          Nivel 3, perforación inminente: chapa adelgazada, la pieza
          pierde rigidez, intervención en 3 meses obligatoria, 400 a
          800&nbsp;EUR. Nivel 4, perforación o estructural: la ITV
          rechazara, intervención inmediata, 600 a 1500&nbsp;EUR
          según zona. En cada nivel, una recomendación clara, sin
          zona gris.
        </p>

        <h2>Una historia de Yaris y tren trasero</h2>
        <p>
          Caso real: Toyota Yaris de 2012, 140000&nbsp;km, propietario
          muy cuidadoso que lo lava cada mes. Al fotografiar bajo el
          tren trasero para un checkup de rutina, la Visión IA detecta
          un nivel 2 en un punto de fijación de la barra Panhard. El
          ojo no veia nada, solo una mancha marrón entre el negro
          sucio. El chapista confirma, trata la zona por 180&nbsp;EUR.
          Seis meses después, misma zona, misma foto: nivel 1,
          estabilizado. Coste evitado: unos 700&nbsp;EUR de
          sustitución de barra si la pieza hubiera cedido en marcha.
        </p>

        <h2>La comparación antes-después</h2>
        <p>
          La verdadera fuerza de la Visión IA no es una foto aislada,
          es la serie. Fotografía las mismas zonas cada seis meses, el
          sistema compara el historial y le alerta cuando una zona
          progresa un nivel. Esa progresión es mucho más informativa
          que un estado instantáneo: una corrosión nivel 1 estable
          desde hace tres anos no es urgente. Una corrosión nivel 1
          que ha pasado a nivel 2 en seis meses es una alerta. El
          tiempo es un dato de entrada.
        </p>

        <h2>Lo que la ITV mira en realidad</h2>
        <p>
          En una{" "}
          <Link href="/es/blog/preparar-itv-diesel-2026-guia">
            ITV 2026
          </Link>
          , el inspector dispone de una lista precisa. Los defectos
          mayores por corrosión son: corrosión perforante en zona
          estructural, corrosión en tubería de freno o fijación de
          suspensión, perforación de larguero o travesero.
          Anticipando esos puntos dos meses antes con Visión IA,
          llega a la ITV con los tratamientos hechos. El inspector
          constata, marca, usted sale con la pegatina.
        </p>

        <h2>La higiene del control periódico</h2>
        <p>
          Un control Visión IA de las zonas sensibles lleva diez
          minutos cada seis meses. Ocho fotos: bajos de puerta
          derecho, izquierdo, paso de rueda trasero derecho, izquierdo,
          bajo tren delantero, bajo tren trasero, y dos fotos a las
          tuberías de freno visibles. La app le guía, reconoce los
          ángulos y le senala si la foto no es suficientemente nítida.
          Diez minutos, dos veces al año. Combinado con el{" "}
          <Link href="/es/blog/checkup-visual-ia-5-puntos-vehiculo-sano">
            checkup visual en cinco puntos
          </Link>{" "}
          y un escaneo OBD2 mensual, mantiene su vehículo a distancia
          total de la rotura imprevista.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
