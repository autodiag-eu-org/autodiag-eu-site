import { ArticleLayout } from "../_shared/ArticleLayout";

export function ArticleESAutodiagVsTaller() {
  return (
    <ArticleLayout
      locale="es"
      title="AutoDiag EU o taller: ¿quién hace qué?"
      date="2026-02-20"
      author="AutoDiag EU"
      readingTime={4}
      category="Guía práctica"
    >
      <p>Se enciende el testigo del motor. ¿Vas directo al taller o lees el código tú mismo? Las dos cosas son útiles, pero no para lo mismo. Esto es lo que sabe hacer cada uno, sin prometer ahorros milagrosos.</p>
      <h2>Lo que puedes hacer en casa</h2>
      <p>Con un adaptador ELM327 Bluetooth (unos 25 €) conectado al puerto OBD2 y una app como AutoDiag EU, puedes:</p>
      <ul>
        <li><strong>Leer los códigos de avería</strong> del motor y entender qué significan</li>
        <li><strong>Seguir mediciones en directo</strong>: temperatura, régimen, sonda lambda, según lo que dé el coche</li>
        <li><strong>Ver si el coche está listo</strong> para el control de emisiones</li>
        <li><strong>Borrar los códigos</strong> después de una reparación y volver a leer para comprobarlo</li>
      </ul>
      <p>Es suficiente para saber si el problema es urgente y para llegar al taller con una información precisa.</p>
      <h2>Lo que solo puede hacer el taller</h2>
      <ul>
        <li><strong>Encontrar la pieza averiada.</strong> Un código describe un síntoma, no una pieza: muchas veces hay que medir, desmontar o comparar</li>
        <li><strong>Leer todas las centralitas</strong> con la herramienta de la marca (ABS, airbags, caja de cambios), sobre todo en coches anteriores a 2008</li>
        <li><strong>Reparar con seguridad</strong> los frenos, la dirección, los airbags y la suspensión</li>
        <li><strong>Conservar la garantía</strong> del fabricante o de la reparación</li>
      </ul>
      <h2>¿Cuánto cuesta?</h2>
      <p>El precio de un diagnóstico es libre y cambia mucho de un taller a otro. Pregúntalo antes de dejar el coche, y pregunta qué incluye: una simple lectura de códigos o la búsqueda de la avería. Algunos talleres lo descuentan de la reparación.</p>
      <p>Por nuestra parte, AutoDiag EU está en beta cerrada y gratuita. Para el lanzamiento están previstas una versión gratuita y una versión Premium de 49 € al año.</p>
      <h2>Tres situaciones habituales</h2>
      <h3>El testigo del motor está encendido, fijo</h3>
      <p>Lee el código, apúntalo y mira si vuelve después de borrarlo. Con un P0420, por ejemplo, se comprueba primero la sonda lambda trasera antes de hablar del catalizador: pregunta al taller qué medición justifica el cambio.</p>
      <h3>El testigo parpadea o el coche pierde potencia</h3>
      <p>Aquí no busques ahorrar: levanta el pie y haz revisar el coche cuanto antes. Un testigo que parpadea indica fallos de encendido que pueden destruir el catalizador.</p>
      <h3>Se acerca la ITV</h3>
      <p>Lee los códigos entre tres y cuatro semanas antes. Tendrás tiempo para reparar y para circular lo suficiente como para que terminen las pruebas de emisiones.</p>
      <h2>En resumen</h2>
      <p>Una app no sustituye a un mecánico. Te evita llegar sin saber nada y te ayuda a hacer las preguntas correctas. Primero lee, después repara.</p>
    </ArticleLayout>
  );
}
