import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticlePTCorreiaDistribuicaoSom() {
  const faq: FaqItem[] = [
    {
      q: "A quantos quilómetros e preciso trocar a correia de distribuição?",
      a: "Depende do modelo: entre 60&nbsp;000 e 180&nbsp;000&nbsp;km conforme o fabricante, ou 5 a 10 anos. Verifique o livro de manutenção. Alguns motores recentes tem corrente em vez de correia, com vida superior mas que também pode falhar &mdash; e também tem assinatura sonora.",
    },
    {
      q: "O que e um motor de interferência?",
      a: "Um motor onde as válvulas e os pistões se podem encontrar se a distribuição saltar ou partir. A maioria dos motores modernos são de interferência. Nesses motores, uma correia que salta dobra válvulas e por vezes danifica pistões, passando a fatura de 450&nbsp;EUR (troca de correia) para 2000-8000&nbsp;EUR (retificação de cabeça ou troca de motor).",
    },
    {
      q: "O Scan Sonoro pode realmente detetar uma distribuição em fim de vida?",
      a: "Sim, com certos limites. Deteta particularmente bem os sinais de desgaste do tensor e da roldana de reenvio, que produzem frequências características antes da rotura. Para a correia em si, os sinais são mais subtis, mas uma mudança de assinatura espectral acima de 70&nbsp;% de confiança justifica uma verificação mecânica.",
    },
    {
      q: "Quais são os ruídos de alerta de uma distribuição fatigada?",
      a: "Um gemido leve a frio, um tique rápido em regime médio, um ligeiro assobio regular que varia com o regime. Esses ruídos são frequentemente mascarados pelo resto do motor, razão pela qual o ouvido humano os perde. O Scan Sonoro isola a sua assinatura espectral especifica.",
    },
    {
      q: "Qual a diferença entre ruído de correia de acessórios e ruído de distribuição?",
      a: "A correia de acessórios (alternador, ar condicionado, direção assistida) emite ruídos mais agudos, mais variados e mais audíveis. A correia de distribuição esta escondida atrás de uma tampa e emite sons abafados, mais graves, que se misturam com o ruído geral. O SVM separa-os graças aos 40 coeficientes MFCC.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="pt"
        title="Correia de distribuição gasta: deteta-lá pelo som antes da rotura"
        date="2026-04-11"
        author="AutoDiag EU"
        readingTime={9}
        category="Prevencao"
      >
        <p>
          Se tivesse de reter apenas uma vantagem do Scan Sonoro,
          seria esta: detetar uma correia de distribuição em fim de
          vida antes de saltar. Porque quando uma correia salta em
          motor de interferência &mdash; e a maioria dos motores
          modernos são &mdash; a fatura parte de 2000&nbsp;EUR e
          sobe rapidamente para 5000, 6000, mesmo 8000&nbsp;EUR
          conforme o numero de válvulas tocadas e o estado dos
          pistões. Ao lado disso, uma troca preventiva custa entre
          400 e 900&nbsp;EUR. A razão e de um para oito no melhor
          dos casos, de um para vinte no pior.
        </p>

        <h2>Porque a distribuição cede sem avisar (os humanos)</h2>
        <p>
          A correia de distribuição esta escondida atrás de uma
          tampa de plástico, geralmente do lado esquerdo do motor
          visto do capot. Essa tampa abafa os sons, e o ruído
          residual mistura-se com o resto do motor: explosões,
          admissão, escape, ventilador. Para um ouvido humano,
          impossível isolar o ruído especifico da distribuição. Por
          isso uma rotura parecera sempre &laquo;repentina&raquo;.
          Na realidade não e: os sinais estavam lá, no espectro,
          desde há semanas.
        </p>

        <h2>A assinatura espectral de uma distribuição que fatiga</h2>
        <p>
          Uma correia nova tem assinatura limpa: pouco ruído
          próprio, harmónicos estáveis, sem picos parasitas. A
          medida que se desgasta, varias coisas acontecem. O
          tensor, que compensa o alongamento da correia, trabalha
          cada vez mais, produzindo um pico espectral a volta dos
          4-6&nbsp;kHz. Os dentes da correia também se desgastam,
          introduzindo harmónicos pares ligados a frequência de
          passagem dos dentes sobre os carretos. Por fim, se a
          roldana de reenvio começa a encravar, aparece um ruído
          cíclico a frequência de rotação da roldana. Esses três
          sinais juntos formam uma impressão que o SVM reconhece
          como &laquo;belt noise&raquo; com confiança crescente.
        </p>

        <h2>As 3 fases de degradação detetáveis</h2>
        <p>
          Fase 1: deriva leve. A confiança &laquo;belt noise&raquo;
          passa de 5&nbsp;% (normal) para 20-30&nbsp;%. Nada visível
          para o utilizador, mas a IA vê uma mudança espectral.
          Momento ideal para planear a troca sem stress. Fase 2:
          alerta amarelo. A confiança atinge 50-70&nbsp;%. Há
          mudança nítida. Recomenda-se verificação por mecânico em
          duas semanas. Fase 3: alerta vermelho. Confiança acima
          dos 80&nbsp;%. E preciso intervir imperativamente, o
          tempo conta-se em dias.
        </p>

        <h2>O que o scan não pode fazer</h2>
        <p>
          Sejamos claros: o Scan Sonoro não substitui uma inspeção
          visual da correia. Deteta uma deriva, não o estado real
          da correia a vista. Se o livro de manutenção diz que e
          hora de trocar a distribuição, troque-a, mesmo que o scan
          esteja calmo. O scan e uma ferramenta complementar, não
          um substituto. O seu interesse e avisar entre duas
          revisões oficiais, quando ainda esta longe da
          quilometragem teórica mas a correia sofreu stress anormal.
        </p>

        <h2>Os fatores que aceleram o desgaste</h2>
        <p>
          Uma correia prevista para 120&nbsp;000&nbsp;km pode dar
          o ar da sua graça aos 60&nbsp;000&nbsp;km em certos
          casos. Aceleradores de desgaste conhecidos: fuga de
          liquido de refrigeração ou óleo sobre a correia (a
          borracha desagrega-se), tensor de origem fraco em certos
          modelos, uso em cidade intensivo com muitos arranques a
          frio, sobreaquecimento motor mesmo pontual, ou
          simplesmente uma troca anterior mal feita com peças
          baratas. Se o seu veiculo sofreu um desses eventos, um
          scan mensal e particularmente recomendável.
        </p>

        <h2>A fusão OBD2 + sonoro</h2>
        <p>
          Certos códigos OBD2 alertam indiretamente sobre a
          distribuição. Um código{" "}
          <Link href="/pt/codes/p0011">P0011</Link> (distribuição
          variável de admissão avançada) pode indicar correia com
          dentes saltados. Um código{" "}
          <Link href="/pt/codes/p0300">P0300</Link> de falhas de
          ignição generalizadas pode resultar do mesmo problema. A
          camada 5 da pipeline funde estas informações: quando um
          desses códigos está presente E um belt noise e detetado
          acima de 40&nbsp;%, o sistema eleva a prioridade do
          diagnóstico. E um exemplo concreto do valor da fusão
          áudio + OBD2.
        </p>

        <h2>O custo de uma deteção perdida</h2>
        <p>
          Nos motores de interferência mais comuns na Europa
          &mdash; Renault 1.5&nbsp;dCi, Peugeot 1.6&nbsp;HDi, VW
          1.6&nbsp;TDI, Fiat 1.3&nbsp;MultiJet, BMW N47 &mdash; a
          rotura de distribuição custa regularmente entre 2500 e
          5000&nbsp;EUR. Em motores premium ou V6, pode
          ultrapassar os 8000&nbsp;EUR. Comparado com os 450-900
          &nbsp;EUR de uma troca preventiva. Mesmo que o seu Scan
          Sonoro só o avise uma única vez na vida do veiculo,
          terá sido largamente rentabilizado. Para ir mais longe,
          leia o nosso artigo sobre{" "}
          <Link href="/pt/blog/prevenir-avaria-motor-diagnostico-sonoro-preventivo">
            o diagnóstico sonoro preventivo
          </Link>{" "}
          e sobre a{" "}
          <Link href="/pt/blog/11-avarias-motor-detetaveis-analise-sonora">
            lista completa das 11 avarias detetáveis
          </Link>
          .
        </p>
      </ArticleLayoutV2>
    </>
  );
}
