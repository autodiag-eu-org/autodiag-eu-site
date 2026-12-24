import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticlePTBatidaMotor() {
  const faq: FaqItem[] = [
    {
      q: "O meu motor bate ao arrancar a frio e depois desaparece, e grave?",
      a: "Não necessariamente. Uma batida breve a frio que desaparece em 10-30 segundos costuma indicar tuchos hidráulicos a repressurizar. Se for diário e o nível de óleo estiver bom, adicione simplesmente um óleo de boa qualidade na próxima mudança. Se a batida persistir em quente ou voltar sob carga, e outra coisa.",
    },
    {
      q: "Qual a diferença entre knock e batida mecânica?",
      a: "O knock e um som metálico agudo que chega sob carga, frequentemente descrito como berlindes numa caixa. Ligado a uma combustão anormal. A batida mecânica (piston slap, rod knock) e mais surda, ritmada com a rotação do motor, e revela uma folga mecânica real. A IA separa as duas assinaturas em menos de um segundo.",
    },
    {
      q: "O código P0325 significa que o meu motor bate?",
      a: "Não, o código P0325 diz respeito ao circuito elétrico do sensor de batida, não a batida em si. O sensor pode estar avariado sem que o motor bata, ou o motor pode bater sem que o código se acenda se o sensor estiver morto. Um scan sonoro verifica a realidade do ruído independentemente do sensor.",
    },
    {
      q: "Quanto custa um motor que bate ignorado?",
      a: "Uma batida de biela severa destrói o motor completo em poucas centenas de quilómetros. Substituição: 2500 a 6000&nbsp;EUR. Deteccao precoce por scan sonoro: troca os casquilhos por 400 a 900&nbsp;EUR.",
    },
    {
      q: "Posso rodar com uma ligeira batida?",
      a: "Até a oficina sim, devagar, sem regimes altos. Não mais que isso. Cada quilómetro com uma batida mecânica agrava o desgaste exponencialmente.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="pt"
        title="Batida de motor: causas, riscos e diagnóstico por IA"
        date="2026-04-11"
        author="AutoDiag EU"
        readingTime={9}
        category="Diagnostico"
      >
        <p>
          Há batida e batida. Um ruído metálico sob o capot não tem nada
          de excecional &mdash; todos os motores produzem alguns, a
          diversos graus. O problema e saber quais são normais e quais
          anunciam uma reparação de 3000&nbsp;EUR. Sem ferramenta, mesmo
          um mecânico experiente pode enganar-se. Com o Scan Sonoro da
          AutoDiag EU obtém uma resposta em menos de um minuto, com
          nível de confiança cifrado.
        </p>

        <h2>As três grandes famílias de batida</h2>
        <p>
          Primeira família: o knock de combustão. Um som metálico agudo
          ao carregar no acelerador, frequentemente em subida ou em
          retoma. A causa e uma auto-inflamação do combustível antes da
          faísca da vela, tipicamente por índice de octano demasiado
          baixo, ignição demasiado avançada ou sensor de batida
          defeituoso (código{" "}
          <Link href="/pt/codes/p0325">P0325</Link>
          ). Segunda família: a batida mecânica, ou piston slap. Um som
          mais surdo, sobretudo a frio, por folga excessiva entre pistão
          e camisa. Terceira família: a batida de biela, a mais grave.
          Um martelamento ritmado que assina casquilhos de biela gastos.
        </p>

        <h2>O que o ouvido não pode fazer</h2>
        <p>
          O ouvido humano tem três grandes defeitos para este
          diagnóstico. Não mede a periodicidade precisa. Não separa as
          frequências. E habitua-se depressa: após três minutos a ouvir,
          o seu cérebro classifica o ruído como fundo. O SVM não tem
          nenhum destes defeitos.
        </p>

        <h2>Como a IA faz a diferença</h2>
        <p>
          Uma batida de biela tem uma assinatura espectral muito
          característica: ataque rápido, decaimento exponencial,
          fundamental em torno de 200-400&nbsp;Hz com harmónicas até
          3&nbsp;kHz, e periodicidade rigorosamente sincronizada com a
          rotação do motor dividida por dois. O piston slap e mais
          largo em frequência, mais amortecido, e diminui claramente
          quando o motor aquece. O knock de combustão e muito mais
          agudo, 5-8&nbsp;kHz, e só aparece sob carga.
        </p>

        <h2>O papel do OBD2 no diagnóstico</h2>
        <p>
          Se tiver um adaptador ligado, a camada 5 do pipeline
          enriquece a previsão com dados OBD2. Um código{" "}
          <Link href="/pt/codes/p0325">P0325</Link>{" "}
          ativo reforça a probabilidade de uma batida de combustão ser
          real. Um código{" "}
          <Link href="/pt/codes/p0011">P0011</Link>{" "}
          sobre a distribuição variável pode mascarar ou amplificar
          certas batidas. Esta fusão aumenta a precisão efetiva de
          91,3&nbsp;% para mais de 94&nbsp;%.
        </p>

        <h2>As causas mais frequentes</h2>
        <p>
          Por ordem de frequência na clientela europeia: combustível de
          ma qualidade (15-20&nbsp;% das batidas ligeiras), afinação de
          ignição deslocada (10&nbsp;%), sensor de batida morto
          (15&nbsp;%), tuchos hidráulicos gastos ou nível de óleo baixo
          (25&nbsp;%), folga de pistão nascente (15&nbsp;%), desgaste de
          casquilhos (10&nbsp;%), e outros (10&nbsp;%). A boa noticia e
          que mais de metade destas causas se repara com menos de
          200&nbsp;EUR &mdash; desde que se apanhe cedo.
        </p>

        <h2>A cascata de degradação</h2>
        <p>
          Um motor que bate, mesmo ligeiramente, não permanece nesse
          estado. A folga mecânica cresce, as partículas metálicas
          contaminam o óleo, e em seis meses passa-se de uma reparação
          de 500&nbsp;EUR a uma substituição de motor completa. Por
          isso insistimos tanto na deteccao precoce.
        </p>

        <h2>O que fazer</h2>
        <p>
          Se ouvir alguma coisa, lance um scan sonoro. Se o sistema
          indicar knock com mais de 60&nbsp;% de confiança, confirme
          com um scan a frio e outro a quente. Se a confiança se
          mantiver alta, passe rapidamente pela oficina, mesmo sem luz
          acesa.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
