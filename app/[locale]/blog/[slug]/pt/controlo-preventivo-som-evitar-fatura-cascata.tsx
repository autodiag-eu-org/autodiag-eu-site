import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticlePTControloPreventivoSom() {
  const faq: FaqItem[] = [
    {
      q: "O que e um controlo preventivo por som?",
      a: "E uma inspeção acústica regular do carro, tipicamente uma vez por mês, durante a qual o Scan Sonoro analisa motor e habitáculo para detetar assinaturas sonoras anormais antes de se transformarem em avaria. E o equivalente a uma consulta médica preventiva: pesca os sinais fracos antes do sintoma brutal.",
    },
    {
      q: "Qual a economia media comparada a reparação curativa?",
      a: "Nos nossos casos reais, um controlo preventivo mensal poupa em media entre 60 e 75&nbsp;% sobre a fatura cumulada num ano, porque apanha as avarias no estádio em que ainda são baratas. Um rolamento de roda detetado a 70&nbsp;% de confiança custa 120&nbsp;EUR. Ignorado seis meses, torna-se um cubo completo a 450&nbsp;EUR, com risco de dano colateral.",
    },
    {
      q: "A quem serve particularmente o controlo preventivo?",
      a: "A todos os proprietários de viaturas com mais de cinco anos ou mais de 80&nbsp;000&nbsp;km. Também aos compradores de usado (diagnóstico a entrega do veiculo), aos vendedores que querem valorizar o carro, aos titulares de garantia mecânica para detetar precocemente o que ainda esta coberto.",
    },
    {
      q: "O controlo preventivo substitui a revisão do mecânico?",
      a: "Não. E complementar. O Scan Sonoro e uma ferramenta de orientação que identifica as zonas a inspecionar. O mecânico confirma com inspeção visual, mecânica, e instrumentos de oficina. O preventivo poupa consultas desnecessárias, mas não substitui a perícia humana.",
    },
    {
      q: "Qual a duração de um controlo preventivo completo?",
      a: "Cinco a dez minutos. Um scan motor ao ralenti em frio, um scan motor quente, um scan habitáculo a rodar a 50&nbsp;km/h, e se possível um teste rápido a 80-90&nbsp;km/h. Os resultados surgem imediatamente no ecrã, com nível de confiança por classe.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="pt"
        title="Controlo preventivo por som: evite a fatura em cascata"
        date="2026-04-12"
        author="AutoDiag EU"
        readingTime={10}
        category="Prevencao"
      >
        <p>
          Uma fatura em cascata e essa sequência catastrófica em que uma
          peça pequena e barata destrói lentamente varias outras peças
          maiores e caras. Começa num amortecedor cansado a 180&nbsp;EUR
          e acaba em 1400&nbsp;EUR entre pneus, geometria, cremalheira e
          rolamento. O controlo preventivo por som existe precisamente
          para cortar essa cascata antes que custe caro.
        </p>

        <h2>Como nasce uma cascata</h2>
        <p>
          Tudo começa com um sinal fraco. Um amortecedor que perde 15&nbsp;%
          de eficácia, uma junta de direção que cria três décimos de
          folga, uma pastilha de travão que se desgasta 2&nbsp;mm a mais
          do lado direito. Nada disto provoca sintoma consciente ao
          condutor. Mas cada uma dessas peças degradadas começa a martelar
          outras peças a sua volta.
        </p>

        <h2>O que o ouvido humano não deteta</h2>
        <p>
          Uma assinatura sonora em mudança de 5&nbsp;% imperceptivel ao
          ouvido. Um ruído que aumenta 1&nbsp;dB por mês. Um rolamento
          cuja frequência fundamental sobe progressivamente de 180 para
          220&nbsp;Hz ao longo de três meses. O Scan Sonoro, com as suas
          138 características MFCC e deltas, vê cada uma destas derivas.
        </p>

        <h2>O protocolo preventivo mensal ideal</h2>
        <p>
          Primeiro dia do mês, motor frio desde a noite anterior. Faz um
          scan motor de 30 segundos ao ralenti. Vê os resultados. Arranca,
          anda 10 minutos para aquecer. Segundo scan motor em quente.
          Depois scan habitáculo a rodar, durante 30 segundos em estrada
          calma. Anota os níveis de confiança em cada classe.
        </p>

        <h2>Os sinais fracos mais rentáveis de detetar</h2>
        <p>
          Por ordem de rentabilidade. Primeiro: rolamento de roda (custa
          cedo 120&nbsp;EUR, tarde 500&nbsp;EUR). Segundo: amortecedor
          (180&nbsp;EUR cedo, 1400&nbsp;EUR tarde). Terceiro: correia
          acessórios (25&nbsp;EUR cedo, 900&nbsp;EUR tarde se a correia
          parte e leva a distribuição). Quarto: sonda lambda (80&nbsp;EUR
          cedo, 1100&nbsp;EUR tarde se mata o catalisador ver o{" "}
          <Link href="/pt/codes/p0420">P0420</Link>).
        </p>

        <h2>Em que confiar</h2>
        <p>
          Regra D3 da app. Igual ou superior a 80&nbsp;% e deteccao
          fiável, atua sem hesitar. Entre 60 e 79&nbsp;% e para vigiar,
          refaz o scan em condições diferentes (frio, quente, em estrada)
          e confirma antes de ir a oficina. Entre 30 e 59&nbsp;% e
          indicativo, olha outros sintomas e repete na semana. Abaixo de
          30&nbsp;% não e concludente, não entres em pânico.
        </p>

        <h2>A filosofia por trás</h2>
        <p>
          Não se trata de transformar cada condutor num mecânico obsessivo,
          mas de lhe dar uma objetividade simples. Um numero, uma
          confiança, uma ação. Assim a viatura deixa de ser uma caixa
          preta que explode em factura surpresa. Para continuar, veja o{" "}
          <Link href="/pt/blog/triplo-diagnostico-som-visao-obd2-completam-se">
            triplo diagnóstico som, visão e OBD2
          </Link>
          .
        </p>
      </ArticleLayoutV2>
    </>
  );
}
