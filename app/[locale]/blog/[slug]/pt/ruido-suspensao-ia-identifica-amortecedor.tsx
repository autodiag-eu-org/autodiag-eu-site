import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticlePTRuidoSuspensao() {
  const faq: FaqItem[] = [
    {
      q: "Como saber se e o amortecedor ou o silentbloc?",
      a: "O amortecedor da um ruído surdo, grave, com ressalto residual após o obstáculo. O silentbloc da um estalido seco e curto, sem ressalto. O Scan Sonoro separa estas duas assinaturas graças a analise da envolvente temporal sobre 138 características.",
    },
    {
      q: "O teste manual de ressalto e fiável?",
      a: "Parcialmente. Deteta os amortecedores totalmente mortos mas falha nos 50-70&nbsp;% de desgaste, que são no entanto a causa principal de perda de aderência em piso molhado. A analise sonora a rodar e nitidamente mais sensível.",
    },
    {
      q: "Amortecedores gastos podem provocar desgaste dos pneus?",
      a: "Sim, e e até a primeira etapa do efeito em cascata. Um amortecedor fatigado deixa a roda saltar, o pneu desgasta-se em dentes de serra (cupping), e a aderência cai. O mesmo pneu gasto acaba por desalinhar a geometria, que arruína a cremalheira.",
    },
    {
      q: "Quando e que os amortecedores devem ser trocados aos pares?",
      a: "Sempre por eixo. Trocar só um lado cria um desequilíbrio de amortecimento que inclina o veiculo ao travar. O orçamento real de um amortecedor passa assim de 180 euros unitário a 350-450 euros por eixo.",
    },
    {
      q: "Quantos quilómetros dura um amortecedor moderno?",
      a: "Entre 80&nbsp;000 e 150&nbsp;000 km consoante o tipo de estrada e o peso do veiculo. Uma carrinha familiar carregada gasta os amortecedores traseiros muito mais rápido que uma berlina solo. Um scan anual basta para detetar o inicio da fadiga.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="pt"
        title="Ruído de suspensão: como a IA identifica o amortecedor fatigado"
        date="2026-04-12"
        author="AutoDiag EU"
        readingTime={10}
        category="Diagnostico"
      >
        <p>
          O amortecedor e um dos elementos mais traiçoeiros do seu
          carro. Desgasta-se tão progressivamente que não se sente
          nada. Um dia conduz um carro que se cola a estrada como um
          carril, um ano depois uma peça que salta como um colchão
          &mdash; e juraria que nada mudou. O Scan Sonoro, por sua
          vez, vê a inflexão logo no primeiro scan comparado ao
          anterior.
        </p>

        <h2>Porque o ouvido não basta</h2>
        <p>
          Um amortecedor são esmaga uma lomba num só movimento. Um
          amortecedor a 60&nbsp;% de desgaste deixa passar um
          ressalto residual de alguns milímetros de amplitude &mdash;
          impercetível ao ouvido, mas que se traduz numa perda de
          apoio mensurável em piso molhado. A analise espetral do
          áudio de habitáculo captura este ressalto residual como uma
          assinatura característica a volta de 8-15 Hz combinada com
          um transitório a 200-400 Hz (o batente que salta no seu
          alojamento).
        </p>

        <h2>As três famílias de ruído de suspensão</h2>
        <p>
          Primeira família: o estalido seco em lomba. Silentbloc
          fatigado, biela de barra estabilizadora com folga, ou prato
          de amortecedor empenado. Assinatura: impulso curto, banda
          larga, sem cauda.
        </p>
        <p>
          Segunda família: o &laquo;ploc&raquo; de ressalto. Amortecedor
          que perde óleo, ou válvula interna gasta. Assinatura:
          impulso seguido de uma ressonância de baixa frequência que
          dura 150 a 300 milissegundos. E exatamente o que o SVM
          deteta melhor.
        </p>
        <p>
          Terceira família: o ranger em curva. Prato superior de
          amortecedor com rolamento preso, ou mola que roca a sua
          espira superior contra o prato. Assinatura: ruído continuo
          modulado pelo ângulo de viragem.
        </p>

        <h2>Protocolo de scan a rodar</h2>
        <p>
          Para um diagnóstico fiável, procure uma estrada com algumas
          juntas de pavimento ou lombas, rode entre 30 e 60 km/h e
          grave trinta segundos. A IA analisa cada janela áudio
          independentemente, o que lhe permite localizar os ruídos em
          relação aos impactos. Um estalido que chega sistematicamente
          após uma lomba e suspeito.
        </p>

        <h2>O efeito em cascata pneu-geometria-cremalheira</h2>
        <p>
          Esta e a sequência que vejo mais frequentemente na oficina.
          Um amortecedor fatigado há dezoito meses. O condutor não se
          apercebe. Os pneus começam a marcar um cupping irregular.
          Ao fim de mais um ano, um dos pneus da frente tem de ser
          mudado com 20&nbsp;000 km menos do que o previsto &mdash;
          primeiro sobrecusto: 180 euros. A geometria esta então
          falseada por causa do ângulo de cambagem dinâmico
          modificado pelo ressalto. A cremalheira ganha folga em seis
          meses: 800 euros suplementares. Total final: 1&nbsp;380
          euros em vez dos 350 euros de amortecedores de origem. O
          Scan Sonoro corta esta cascata pela raiz ao detetar o
          inicio do desgaste.
        </p>

        <h2>SVM 7 classes e 75,05&nbsp;%: o que significa concretamente</h2>
        <p>
          O nosso modelo de habitáculo separa sete categorias: travão,
          suspensão, rolamento, direção, climatização, pneu e silêncio
          de referência. Num conjunto de teste independente, atinge
          75,05&nbsp;% de precisão. E menos do que os 91,3&nbsp;% do
          scan de motor, e não e por acaso: os ruídos do habitáculo
          são mais variados, mais breves, mais misturados com o
          transito exterior. Mas 75&nbsp;% continua largamente acima
          do ouvido humano em condições reais, sobretudo quando o
          condutor se habituou aos sons do seu próprio veiculo.
        </p>

        <h2>Quando o scan realmente salva</h2>
        <p>
          O caso mais frequente: um condutor que manda fazer o scan
          do carro duas semanas antes da IPO e descobre uma pontuação
          &laquo;suspensão&raquo; a 62&nbsp;%. Manda verificar, o
          amortecedor da frente esquerdo tem fuga. Reparação 350
          euros, IPO passada sem problemas. Se tivesse chegado no
          dia da IPO, reprovação imediata, mais a reinspecao a pagar,
          mais o risco de o pneu também ter de ser trocado.
        </p>

        <h2>Para ir mais longe</h2>
        <p>
          Continue a leitura com o artigo sobre o{" "}
          <Link href="/pt/blog/usure-invisible-composant-fatigue-endommage-autre">
            desgaste invisível e o efeito em cascata
          </Link>
          {" "}e o{" "}
          <Link href="/pt/blog/bruit-roulement-roue-detecter-usure-avant-ct">
            rolamento de roda antes da IPO
          </Link>
          . Para os códigos OBD2 que podem surgir em paralelo com
          uma suspensão morta, veja a nossa página{" "}
          <Link href="/pt/codes/p0325">P0325</Link>
          {" "}: um sensor de detonação pode ser perturbado por
          vibrações de suspensão demasiado fortes.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
