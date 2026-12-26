import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticlePTDiagnosticoPreventivo() {
  const faq: FaqItem[] = [
    {
      q: "Quanto se pode poupar realmente com diagnóstico preventivo?",
      a: "Em uso normal com um carro com mais de cinco anos, observam-se facilmente entre 800 e 2500&nbsp;EUR de poupança por ano. Vem de avarias detetadas antes de partir (rolamentos, distribuição, lambda) e de peças trocadas no bom momento. A poupança não vem de uma só peça grande mas da acumulação de pequenas decisões a tempo.",
    },
    {
      q: "Um Scan Sonoro mensal é realmente útil?",
      a: "Sim. A maioria dos desgastes mecânicos evolui ao longo de semanas ou meses. Um scan mensal mostra a curva e não apenas a foto. Uma confiança que passa de 15&nbsp;% a 60&nbsp;% em bearing noise em três meses é um sinal claro impossível de detetar com um scan único.",
    },
    {
      q: "Que avarias são mais rentáveis de prevenir?",
      a: "Por ordem: quebra de motor por distribuição negligenciada (até 5000&nbsp;EUR de poupança), catalisador destruído por lambda cansada (1500 a 2500&nbsp;EUR), turbo partido por falta de óleo (1500 a 3000&nbsp;EUR), caixa de velocidades grelhada por embraiagem a patinar demais (2000 a 4500&nbsp;EUR), e pneus destruídos por defeito de geometria ou amortecedor (300 a 800&nbsp;EUR).",
    },
    {
      q: "Como priorizar com vários alertas?",
      a: "Use a pontuação de saúde: trate primeiro o que mais pesa. Um código OBD2 crítico vai antes de uma anomalia sonora a 55&nbsp;% de confiança. Uma fuga visual ativa vai antes de uma corrosão superficial ligeira. A pontuação dá a hierarquia num relance.",
    },
    {
      q: "É preciso reparar tudo de imediato?",
      a: "Não. Algumas anomalias podem ser vigiadas antes de tratadas, desde que sejam realmente vigiadas. A app segue a evolução e alerta quando se cruza um limiar. A reparação imediata só é necessária para avarias críticas ou de segurança.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="pt"
        title="Diagnóstico preventivo: como poupar vários milhares de euros por ano"
        date="2026-04-14"
        author="AutoDiag EU"
        readingTime={10}
        category="Poupanças"
      >
        <p>
          Ninguém gosta de pagar uma reparação não prevista. Um
          orçamento de 1800&nbsp;EUR numa sexta à tarde é o momento em
          que se pergunta porque não viu nada a chegar. Na maioria das
          vezes, essas grandes faturas não são fatalidade. São pequenas
          avarias deixadas sem tratar até partirem outra coisa. O
          diagnóstico preventivo tem um só objetivo: cortar essa
          cascata.
        </p>

        <h2>A regra de ouro: detetar antes de partir</h2>
        <p>
          Um rolamento de roda a começar a marcar custa 150&nbsp;EUR.
          Deixado demasiado tempo, destrói o cubo (400&nbsp;EUR),
          estraga o disco por aquecimento (120&nbsp;EUR), gasta um pneu
          em viez (180&nbsp;EUR) e até fragiliza a manga de eixo
          (250&nbsp;EUR). Detetado cedo: 150&nbsp;EUR. Tarde:
          900&nbsp;EUR. O Scan Sonoro capta a assinatura bearing noise
          a partir de 5&nbsp;% de desgaste anormal. Veja{" "}
          
          o artigo sobre rolamentos
          
          .
        </p>

        <h2>Caso 1: a sonda lambda cansada</h2>
        <p>
          Uma lambda a montante tem uma vida típica de
          150000&nbsp;km. Ao cansar, envia valores enviesados a
          centralina que compensa enriquecendo a mistura. Consumo em
          alta, catalisador sobrecarregado, depois um{" "}
          <Link href="/pt/codes/p0420">P0420</Link> quando o
          catalisador está atacado. Reparar a lambda a tempo: 80 a
          150&nbsp;EUR. Reparar lambda + catalisador: 1200 a
          2000&nbsp;EUR. A deteção preventiva vê a deriva muito antes
          do limiar de código.
        </p>

        <h2>Caso 2: a correia de distribuição</h2>
        <p>
          O cenário catástrofe por excelência. Em motor de interferência
          (a maioria dos modernos), uma rotura de distribuição bate as
          válvulas nos pistões. 3500 a 6000&nbsp;EUR. Uma distribuição
          mudada a tempo (100000 a 160000&nbsp;km conforme modelo)
          custa 500 a 1200&nbsp;EUR. O Scan Sonoro identifica
          assinaturas de folga ou tensão anormal antes da quebra.
        </p>

        <h2>Caso 3: o turbo e as suas poças</h2>
        <p>
          Um turbo a começar a verter óleo pelo chumaceira do veio
          acaba sem lubrificação e gripa. A deteção visual de um traço
          de óleo no tubo de admissão mais um assobio anormal permite
          intervir por 400 a 800&nbsp;EUR. Um turbo estourado: 1500 a
          3000&nbsp;EUR, mais danos por óleo engolido se for longe.
        </p>

        <h2>Caso 4: amortecedores e danos colaterais</h2>
        <p>
          Um amortecedor a vazar deixa progressivamente de amortecer.
          O pneu salta, o desgaste fica desigual, os discos aquecem
          mais, o trem rolante envelhece mais depressa. Um par de
          amortecedores: 300 a 500&nbsp;EUR. Não mudar: 400&nbsp;EUR de
          pneus por ano mais desgaste acelerado. A análise
          acelerómetro do Drive Test mede o coeficiente zeta sem
          desmontar.
        </p>

        <h2>Caso 5: injetores diesel entupidos</h2>
        <p>
          Um injetor a gotejar envia mais combustível do que previsto
          ao cilindro. Sintoma: consumo anormal, fumos negros, misfire
          ocasional. Deixado demasiado tempo, danifica o pistão ou o
          FAP. Limpar ou trocar a tempo: 150 a 400&nbsp;EUR. Reparar os
          danos: 1500&nbsp;EUR e mais. A fusão Scan Sonoro (classe
          injector noise) + OBD2 (fuel trims anormais) dá uma deteção
          precoce fiável.
        </p>

        <h2>O balanço anual de um proprietário atento</h2>
        <p>
          Exemplo cifrado num carro de 9 anos, 130000&nbsp;km. No ano,
          a app detetou: uma deriva lambda (reparada por 110&nbsp;EUR,
          1000&nbsp;EUR poupados no catalisador), um rolamento
          nascente (180&nbsp;EUR, 600&nbsp;EUR poupados em disco e
          pneu), início de fuga turbo (400&nbsp;EUR de retoque,
          1800&nbsp;EUR poupados na troca completa), e desgaste de
          pastilhas detetado antecipadamente (70&nbsp;EUR,
          250&nbsp;EUR poupados no disco riscado). Despesa total:
          760&nbsp;EUR. Poupança total: 3650&nbsp;EUR. Margem líquida:
          cerca de 2890&nbsp;EUR no ano.
        </p>

        <h2>O paradoxo da prevenção</h2>
        <p>
          O problema da prevenção é que nunca se veem as catástrofes
          evitadas. Só se vê o preço das pequenas reparações feitas.
          Por isso muitos proprietários descuidam o diagnóstico
          preventivo. A pontuação de saúde, historiada na app, torna
          esse comparativo visível e concreto. Veja{" "}
          
          como se calcula a pontuação de saúde
          
          .
        </p>

        <h2>O verdadeiro luxo é a tranquilidade</h2>
        <p>
          Para além dos números, o diagnóstico preventivo traz algo
          difícil de monetizar: sabe onde está o seu carro. Sem
          dúvidas, sem angústia, sem surpresas de orçamento. Parte de
          fim de semana sabendo que esta tudo OK. Vende o seu carro
          com histórico claro e pontuação recente. Isso também tem
          valor.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
