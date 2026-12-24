import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticlePTTriploDiagnostico() {
  const faq: FaqItem[] = [
    {
      q: "Porque não basta o OBD2?",
      a: "O OBD2 só vê o que a centralina decidiu codificar. Uma correia que range, um apoio de motor cansado, um liquido de travão que começa a escurecer: nada disto aparece em OBD2. O som e a visão apanham esta zona cega.",
    },
    {
      q: "O que o Scan Sonoro deteta que o OBD2 não vê?",
      a: "Batida mecânica precoce, fuga de ar de admissão, correia que patina, rolamento que ronca, amortecedor cansado, apoio de motor com folga, escape a fendilhar, compressor de climatização gripado. Todos invisíveis a centralina porque não são anomalias elétricas.",
    },
    {
      q: "A visão IA lê as matriculas?",
      a: "Não. A visão IA analisa fluidos (cor do óleo, nível do refrigerante, aspeto do liquido de travões), pontos de corrosão, estado visual de correias, fugas no bloco. E uma inspeção visual assistida, não reconhecimento de matriculas.",
    },
    {
      q: "As três camadas fundem-se automaticamente?",
      a: "Sim. O pipeline cruza os resultados das três fontes e eleva a confiança final quando duas ou três fontes apontam no mesmo sentido. Um P0420 OBD2 mais uma batida metálica detetada no escape mais uma mancha de óleo visual igual a 98&nbsp;% de confiança de catalisador comprometido.",
    },
    {
      q: "Preciso do adaptador ELM327 para beneficiar do som?",
      a: "Não. O scan sonoro e a visão funcionam sem nenhum hardware além do telemóvel. O adaptador adiciona apenas a terceira camada, a OBD2, que enriquece ainda mais a confiança final. Comece com som e visão, adicione o dongle depois.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="pt"
        title="Triplo diagnóstico: como som, visão e OBD2 se completam"
        date="2026-04-13"
        author="AutoDiag EU"
        readingTime={11}
        category="Tecnologia"
      >
        <p>
          A filosofia da AutoDiag EU assenta numa constatação simples:
          nenhuma fonte de dados e suficiente sozinha para dar um
          diagnóstico completo de um automóvel moderno. O OBD2 e
          fabuloso, mas só vê o elétrico. O som apanha a mecânica mas não
          vê os líquidos. A visão capta os líquidos e a corrosão, mas não
          ouve. Ao cruzar as três fontes, conseguimos cobrir praticamente
          toda a superfície de avarias possíveis.
        </p>

        <h2>A zona cega do OBD2</h2>
        <p>
          Um OBD2 moderno lê entre 200 e 400 parâmetros num carro de
          2015. Parece muito. Mas esses parâmetros referem-se quase todos
          a eletricidade: tensão das sondas, tempo de injeção, ângulo de
          avanço, fluxo de ar medido. Nada sobre o estado físico das
          peças. Um apoio de motor pode estar a rachar durante 30&nbsp;000&nbsp;km
          sem fazer piscar um único bit da centralina.
        </p>

        <h2>A camada acústica: ouvir o que a centralina não sente</h2>
        <p>
          O Scan Sonoro funciona com o microfone do telemóvel, a 16&nbsp;kHz.
          A gravação de 30 segundos passa pelas 7 camadas do pipeline:
          controlo de qualidade, redução de ruído, extração de 138
          características MFCC, SVM 11 classes, fusão com OBD2, interprete
          Claude, afixação com código de cores. A assinatura espectral de
          uma correia a patinar e totalmente diferente de uma bomba de
          água a falhar.
        </p>

        <h2>A camada visual: ver o que o som não apanha</h2>
        <p>
          A visão IA tira fotos do compartimento do motor e analisa a
          cor e textura dos fluidos. Óleo escuro e grosso sinaliza falta
          de revisão. Refrigerante laranja em vez de verde indica
          contaminação. Liquido de travão escuro na vasilha aponta
          humidade absorvida. Uma corrosão verde azulada num terminal de
          bateria anuncia um contacto deficiente. Tudo inacessível ao som.
        </p>

        <h2>A fusão: quando três ficam mais que três</h2>
        <p>
          A camada 5 do pipeline e a mais subtil. Em vez de dar a cada
          fonte uma opinião isolada, cruza sistematicamente os
          resultados. Um código{" "}
          <Link href="/pt/codes/p0171">P0171</Link>{" "}
          (mistura pobre) sozinho em OBD2 da 60&nbsp;% de confiança numa
          fuga de ar. O mesmo P0171 combinado com uma assinatura sonora
          de assobio detetada em torno dos 2&nbsp;kHz durante 3 segundos
          sobe essa confiança a 92&nbsp;%.
        </p>

        <h2>Exemplos concretos de sinergia</h2>
        <p>
          Primeiro. Um motor que tem sede de óleo. OBD2 mostra P0300
          (falhas de ignição). Som deteta uma batida metálica a 45&nbsp;%
          de confiança na classe &laquo;piston slap&raquo;. Visão vê
          fumo azul no escape. A fusão concluiu com 95&nbsp;% de
          confiança: desgaste de segmentos. Nenhuma fonte sozinha teria
          chegado tão perto.
        </p>

        <h2>O papel de cada camada na confiança final</h2>
        <p>
          O SVM dos 91,3&nbsp;% em motor e 75,05&nbsp;% em habitáculo e o
          pilar. O OBD2 afina por regras especialistas. A visão traz um
          peso entre 0 e 25&nbsp;pontos percentuais. Claude interpreta em
          Português, mas nunca inventa o numero: o valor vem sempre do
          SVM fundido com o OBD2.
        </p>

        <h2>Para continuar a leitura</h2>
        <p>
          Veja o artigo sobre{" "}
          <Link href="/pt/blog/7-ruidos-interior-carro-nao-ignorar">
            os 7 ruídos de interior a nunca ignorar
          </Link>{" "}
          e o{" "}
          <Link href="/pt/blog/controlo-preventivo-som-evitar-fatura-cascata">
            controlo preventivo
          </Link>
          .
        </p>
      </ArticleLayoutV2>
    </>
  );
}
