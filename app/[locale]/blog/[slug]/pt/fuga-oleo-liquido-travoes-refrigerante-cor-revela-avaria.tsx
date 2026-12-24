import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticlePTFugaCorRevela() {
  const faq: FaqItem[] = [
    {
      q: "Porque os líquidos do carro tem cores diferentes?",
      a: "Cada liquido tem função especifica e química adaptada, o que da colorações naturais ou adicionadas. O óleo motor fica castanho por oxidação, o refrigerante e colorido de propósito para ser identificável e detetar fugas, o liquido de travões e quase transparente para se manter quimicamente neutro. São índices valiosos para o diagnóstico.",
    },
    {
      q: "Uma fuga vermelho cereja e sempre de caixa automática?",
      a: "Quase sempre. A caixa automática usa ATF (Automatic Transmission Fluid) vermelho cereja quando novo. A direção assistida por vezes partilha essa cor mas mais âmbar. A posição sob o veiculo decide: caixa&nbsp;= centro, direção&nbsp;= perto da cremalheira.",
    },
    {
      q: "O meu refrigerante está a ficar castanho, e grave?",
      a: "Sim. Um refrigerante que puxa para castanho esta contaminado por depósitos de ferrugem interna (radiador, bloco motor) ou misturado com óleo se uma junta de cabeça começa a ceder. Em qualquer caso e um alerta: purgar rapidamente e inspeção profunda.",
    },
    {
      q: "O liquido de travões transparente pode estar igualmente mau?",
      a: "Sim, totalmente. O liquido de travões novo e transparente a amarelo palha, mas absorve humidade com o tempo e escurece progressivamente. Um liquido castanho escuro perdeu as suas propriedades e deve ser trocado, mesmo sem fuga visível.",
    },
    {
      q: "O limpa-vidros azul pode confundir-se com outro liquido?",
      a: "Raramente. O azul franco do limpa-vidros e muito distinto. Alguns anticongelantes também são azuis mas mais escuros e densos. Em caso de duvida, a posição da mancha decide: uma fuga de limpa-vidros esta perto do reservatório dianteiro ou sob a mala (modelos com bicos traseiros).",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="pt"
        title="Fuga de óleo, liquido de travões ou refrigerante: a cor revela a avaria"
        date="2026-04-13"
        author="AutoDiag EU"
        readingTime={10}
        category="Diagnostico visual"
      >
        <p>
          Cada liquido no seu carro tem a sua história química. Essas
          histórias leem-se na cor, na textura e no cheiro. Um bom
          mecânico identifica uma fuga em três segundos apenas a
          olhar para a mancha. A Visão IA da AutoDiag&nbsp;EU aprendeu
          a mesma linguagem, estudando milhares de imagens anotadas.
          Neste artigo mostro-lhe o catálogo completo, porque cada
          liquido tem essa cor e o que uma fuga lhe diz realmente
          sobre a saúde do seu veiculo.
        </p>

        <h2>O óleo motor: a memória do tempo</h2>
        <p>
          Acabado de sair do bidão, o óleo motor e dourado, quase
          âmbar, com transparência marcada. Após mil quilómetros no
          motor começa a escurecer: resíduos de combustão, partículas
          de carbono, vestígios de desgaste metálico dão-lhe pouco a
          pouco esse tom castanho-preto característico. Uma fuga de
          óleo e quase sempre castanha no chão, com viscosidade
          media: espalha-se devagar e deixa um halo oleoso. Posição
          quase sempre sob o bloco motor ou cárter. Custo típico:
          junta do cárter 80 a 180&nbsp;EUR, retentor de cambota lado
          distribuição 250 a 450&nbsp;EUR, junta da tampa de
          balanceiros 120 a 220&nbsp;EUR.
        </p>

        <h2>O refrigerante: o camaleão colorido</h2>
        <p>
          As formulações variam conforme construtor e idade. Os
          antigos IAT são verdes fluorescentes, ainda usados em
          antigos Peugeot ou Citroen. Os OAT são laranja ou rosa:
          G12+ rosa da Volkswagen, Dex-Cool laranja da General Motors.
          Os HOAT misturam ambos: amarelo ou turquesa. Cada cor
          sinaliza uma química diferente, e misturar duas famílias
          causa gelificacao que destrói o circuito. A Visão IA
          reconhece a cor, identifica o grupo e avisa se houver
          incoerência com o seu modelo. A fluidez e baixa (quase
          como água), o cheiro ligeiramente adocicado. Posição típica:
          a frente do motor ou sob o radiador.
        </p>

        <h2>O liquido de travões: o transparente mortal</h2>
        <p>
          Uma fuga de liquido de travões e a única que obriga a
          paragem imediata do veiculo. Novo, e transparente a amarelo
          palha, muito fluido, cheiro algo químico. Usado, escurece
          para castanho porque absorve humidade (e higroscópico, e a
          sua função). Uma fuga esta perto de uma roda (bomba ou
          pinça), sob o cilindro mestre no compartimento do motor,
          ou ao longo de uma canalização. O risco: perda de pressão
          do circuito e perda progressiva de travagem. Custo: de
          40&nbsp;EUR por uma simples purga a 300&nbsp;EUR por uma
          pinça inteira. A Visão IA deteta o tom quase transparente e
          classifica-o como alerta critico automaticamente. Se
          identificar liquido de travões, a recomendação e sempre:
          não circular, reboque.
        </p>

        <h2>A caixa automática: o vermelho que vira castanho</h2>
        <p>
          O ATF e vermelho cereja quando novo, especialmente para ser
          reconhecível. Contaminado, usado ou sobreaquecido, escurece
          para um castanho avermelhado pouco apetitoso. O cheiro
          torna-se queimado &mdash; sinal claro de que o seu
          conversor de binário sobreaqueceu. Uma fuga de ATF e rara
          mas severa: caixa que patina, mudanças lentas, solavancos.
          Custo: junta de caixa 300 a 600&nbsp;EUR, troca de óleo
          150 a 250&nbsp;EUR, caixa completa 2500 a 4500&nbsp;EUR.
          Ver também como o{" "}
          
            diagnóstico autónomo se compara a oficina
          
          .
        </p>

        <h2>A direção assistida: o vermelho âmbar discreto</h2>
        <p>
          Alguns veículos (BMW, Mercedes, Renault antigos) usam
          direção assistida hidráulica com fluido vermelho âmbar.
          Mais claro que o ATF, mais denso que o liquido de travões.
          Uma fuga esta sob a cremalheira ou perto da bomba. Nota a
          fuga no volante: direção pesada, chiadeira ao virar até ao
          máximo. Custo: 120 a 280&nbsp;EUR por uma junta, 400 a
          900&nbsp;EUR por uma cremalheira. A Visão IA distingue-o do
          ATF pela posição: cremalheira para direção, centro para
          caixa.
        </p>

        <h2>Os outros: limpa-vidros, GPL, AdBlue</h2>
        <p>
          O limpa-vidros e azul claro ou rosa conforme a estação,
          muito fluido, cheiro cítrico ou alcoólico. Inofensivo
          exceto para o bolso se o reservatório bater em algo. O
          AdBlue, em diesel Euro 6, e transparente mas deixa
          vestígios brancos ao secar (e ureia). Uma fuga de AdBlue
          provoca o{" "}
          <Link href="/pt/codes/p0300">
            código P0300 e por vezes um P0420
          </Link>{" "}
          quando o catalisador SCR perde eficiência. O GPL foge em
          fase gasosa e não e visível no chão &mdash; a Visão IA
          não o deteta, e preciso um detetor olfativo ou um controlo
          em oficina.
        </p>

        <h2>O protocolo da duvida</h2>
        <p>
          Quando hesita entre dois líquidos, a Visão IA usa uma
          árvore de decisão. Primeira pergunta: cor dominante?
          Castanho-preto&nbsp;= óleo quase certo.
          Vermelho&nbsp;= ATF ou direção.
          Verde/laranja/rosa&nbsp;= refrigerante quase certo.
          Transparente&nbsp;= travões ou limpa-vidros. Segunda
          pergunta: onde está a mancha sob o veiculo?
          Centro&nbsp;= caixa ou direção. Bloco&nbsp;= motor.
          Roda&nbsp;= travões. Frente em baixo&nbsp;= radiador.
          Terceira pergunta: há quanto tempo esta parado? Esse dado
          calcula o caudal. As três respostas convergem num
          diagnóstico com índice de confiança. Acima de 85&nbsp;% a
          IA afirma. Entre 60 e 85&nbsp;% propõe duas hipóteses e
          pede para precisar (cheiro, textura). Abaixo de 60&nbsp;%
          orienta-o diretamente para a oficina. Para completar, leia
          também{" "}
          <Link href="/pt/blog/visao-ia-detetar-fugas-sob-carro-telemovel">
            deteção de fugas sob o carro
          </Link>
          .
        </p>
      </ArticleLayoutV2>
    </>
  );
}
