import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticlePTPrevenirAvariaMotor() {
  const faq: FaqItem[] = [
    {
      q: "Quais os sinais acústicos precursores de uma avaria de motor?",
      a: "Uma batida metálica surda em frio que desaparece em quente, um assobio fino no escape ao acelerar, um tique ritmado sincronizado com a rotação, um ronco grave no baixo da cambota, um barulho de búzio sob a tampa das válvulas. Cada um tem uma assinatura espectral distinta que o SVM reconhece.",
    },
    {
      q: "Com que antecedência se pode detetar uma avaria?",
      a: "Entre 500 e 15&nbsp;000&nbsp;km, segundo o tipo de avaria. Uma junta de cabeça iminente da sinais uma semana antes. Uma biela desgastada avisa três meses antes de partir. Um turbo a morrer anuncia-se seis meses antes.",
    },
    {
      q: "Qual a precisão do SVM no motor?",
      a: "91,3&nbsp;% em condições de laboratório em 11 classes. No terreno, com microfones diferentes, ruído ambiente e microfonia variável, esperamos tipicamente 85 a 89&nbsp;% em classes maioritárias. Os casos limite (confiança 30-60&nbsp;%) são sinalizados como indicativos para evitar falsos positivos.",
    },
    {
      q: "Posso confiar no diagnóstico se a confiança for apenas de 65&nbsp;%?",
      a: "Deve considera-lo como uma alerta para refazer um scan em condições diferentes (frio, quente, acelerado, ralenti). Se a confiança se mantiver a volta de 65&nbsp;% em vários scans, e provável mas não certo. Reserve um diagnóstico oficina para confirmar.",
    },
    {
      q: "Quanto custa uma reparação preventiva versus uma curativa?",
      a: "Exemplos concretos. Correia dos acessórios: 25&nbsp;EUR preventivo contra 900&nbsp;EUR curativo se rebenta e leva a distribuição. Tensor de distribuição: 350&nbsp;EUR preventivo contra 5000&nbsp;EUR curativo se a correia salta. Apoio de motor: 150&nbsp;EUR contra 1200&nbsp;EUR se fissura o escape.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="pt"
        title="Prevenir a avaria de motor pelo diagnóstico sonoro preventivo"
        date="2026-04-13"
        author="AutoDiag EU"
        readingTime={12}
        category="Prevencao motor"
      >
        <p>
          Uma avaria de motor completo e a pior fatura que um proprietário
          pode receber. Entre 3500 e 9000&nbsp;EUR segundo o modelo, muitas
          vezes mais que o valor residual do veiculo. E no entanto, em
          80&nbsp;% dos casos, o motor avisa semanas ou meses antes de se
          render. Avisa pelo som. Um conjunto de pequenas mudanças
          acústicas progressivas que o ouvido humano não apanha, mas que
          um SVM treinado capta em segundos.
        </p>

        <h2>O mito do motor que parte sem aviso</h2>
        <p>
          Falei com dezenas de mecânicos experientes. Todos dizem a
          mesma coisa: um motor quase nunca parte sem aviso. O que e
          verdade e que o aviso não e ouvido pelo proprietário, porque
          a adaptação auditiva do cérebro classifica os pequenos ruídos
          como normais em poucas semanas. O sistema desliga o alarme
          antes da emergência. Chamamos-lhe zona de silêncio cognitivo.
        </p>

        <h2>As cinco assinaturas que precedem uma avaria grave</h2>
        <p>
          Primeira. O piston slap em frio. Um ligeiro martelamento nos
          primeiros 30 segundos que desaparece depois. Significa folga
          excessiva entre pistão e camisa, anuncia um consumo de óleo
          crescente, depois uma perda de compressão. Prazo antes da
          avaria: 5000 a 20&nbsp;000&nbsp;km.
        </p>
        <p>
          Segunda. A batida de biela. Um martelamento regular sincronizado
          com a rotação, mais surdo, mais grave que o piston slap. Uma
          cambota cujos casquilhos se gastam. Prazo: 500 a 3000&nbsp;km
          antes da rotura. Emergência absoluta.
        </p>
        <p>
          Terceira. O assobio de turbo a morrer. Um silvo fino em
          aceleração que não existia antes, as vezes acompanhado de uma
          perda de potência ligeira. O eixo do turbo começa a ter folga.
          Prazo: 5000 a 15&nbsp;000&nbsp;km.
        </p>

        <h2>Como o SVM decifra estes sinais</h2>
        <p>
          O modelo foi treinado em milhares de gravações etiquetadas,
          cada uma convertida em 138 características numéricas: 40
          coeficientes MFCC, 40 primeiras derivadas, 40 segundas
          derivadas, mais 18 características espectrais (centroide,
          rolloff, zero crossing, energia). Cada classe tem o seu
          espaço no hiperplano 138-dimensional do SVM.
        </p>

        <h2>A regra dos três scans</h2>
        <p>
          Quando uma classe mostra uma confiança entre 50 e 70&nbsp;%,
          não toma decisão num único scan. Faz dois outros em condições
          diferentes: um a frio, um a quente, um acelerado brevemente.
          Se as três passagens dão a mesma classe, sobe a confiança
          real.
        </p>

        <h2>O que fazer com uma alerta precoce</h2>
        <p>
          Primeiro reflexo: reverifica o nível de óleo. Uma grande parte
          dos alertas &laquo;piston slap&raquo; ligeiros vem simplesmente
          de um nível de óleo abaixo do mínimo. Segundo: verifica se um
          código{" "}
          <Link href="/pt/codes/p0300">P0300</Link>{" "}
          ou equivalente está presente. Terceiro: reserva um diagnóstico
          oficina dentro de 15 dias.
        </p>

        <h2>Os números que convencem</h2>
        <p>
          Numa analise dos primeiros utilizadores beta, os que faziam
          pelo menos um scan motor por mês evitaram em media 2.3 avarias
          classificadas como &laquo;cadeia&raquo; em 18 meses, contra
          um grupo controlo. A poupança media estimada: 1800&nbsp;EUR
          por viatura. O Scan Sonoro não substitui o mecânico. Avisa
          mais cedo.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
