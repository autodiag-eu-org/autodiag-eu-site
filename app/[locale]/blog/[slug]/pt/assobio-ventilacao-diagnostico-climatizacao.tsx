import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticlePTAssobioVentilacao() {
  const faq: FaqItem[] = [
    {
      q: "Um assobio de ventilação é perigoso?",
      a: "Não, nunca diretamente. Mas e muitas vezes um sinal precursor de um problema mais caro: filtro colmatado, rolamento do ventilador morto ou embraiagem do compressor de ar condicionado em fim de vida. Detetar cedo evita passar de uma reparação de 30 euros para uma fatura de 900 euros.",
    },
    {
      q: "Como diferenciar um ruído de compressor e um de ventilador?",
      a: "O compressor do AC estala ao engatar (ao ligar o AC) e o seu ruído e constante em velocidade. O ventilador, pelo contrário, muda de frequência ao subir a velocidade. O Scan Sonoro separa ambos graças a modulação temporal.",
    },
    {
      q: "Porque é que a ventilação assobia mais no inverno?",
      a: "Duas razões: o ar frio e mais denso e passa pior num filtro colmatado, e o sistema funciona quase continuamente para o desembaciamento. Um filtro de habitáculo de 15 euros resolve 60&nbsp;% dos casos.",
    },
    {
      q: "O scan do habitáculo deteta uma fuga de AC?",
      a: "Indiretamente. Uma fuga traduz-se por um compressor que engata com mais frequência (ruído repetido) e por vezes por um assobio da válvula de expansão em baixa carga. O SVM não classifica diretamente uma fuga, mas sinaliza a anomalia de assinatura.",
    },
    {
      q: "Um assobio constante pode vir de outro lado?",
      a: "Sim: uma junta de porta defeituosa que assobia a 110 km/h, uma tomada de ar do motor que sobe pelo painel, ou um retrovisor mal ajustado. A IA distingue pela zona espetral: 2-4 kHz para juntas, 6-10 kHz para a ventilação.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="pt"
        title="Assobio de ventilação: diagnóstico dos ruídos de climatização"
        date="2026-04-12"
        author="AutoDiag EU"
        readingTime={8}
        category="Scan sonoro do habitáculo"
      >
        <p>
          Costumam-se ignorar os ruídos de ventilação porque não afetam a
          segurança. Grande erro de avaliação: são muitas vezes os
          primeiros sinais fracos de um sistema de climatização que
          começa a fatigar-se, e a passagem de um problema de 20 euros
          (filtro) para um de 900 euros (compressor) joga-se em três a
          seis meses. O Scan Sonoro de habitáculo capta estes sinais
          muito cedo.
        </p>

        <h2>O ventilador e o seu rolamento</h2>
        <p>
          O motor de ventilação e um pequeno motor elétrico com um
          rolamento de esferas interno. Quando começa a fatigar-se emite
          um assobio modulado pela velocidade de rotação: leve na
          velocidade 1, forte na velocidade 4. É muito característico. No
          plano espetral, o rolamento fatigado acrescenta harmónicos
          entre 2-5 kHz que não existem num motor sadio. O SVM de
          habitáculo reconhece esta assinatura na sua classe
          &laquo;ventilação&raquo; e separa-a dos outros ruídos.
        </p>

        <h2>O filtro de habitáculo colmatado</h2>
        <p>
          E a causa mais frequente e a mais benigna. Quando o filtro
          enche de pólen, folhas e poeiras, o ar passa pior e cria um
          assobio a entrada. O ruído aumenta ao aumentar a ventilação.
          Solução: 15 euros de filtro e dez minutos de substituição. O
          problema é que, deixando correr, o motor do ventilador força, o
          seu rolamento aquece e a fatura passa de 15 euros para 180
          euros em poucos meses.
        </p>

        <h2>A palheta de distribuição de ar</h2>
        <p>
          Um estalido ou um ranger repetitivo ao mudar a direção de ar
          (pés, rosto, para-brisas) indica um motor de palheta fatigado
          ou um came de plástico partido. Em muitos veículos, o problema
          torna-se invisível no tablier e já não consegue direcionar o
          ar. A substituição custa entre 200 e 600 euros consoante a
          acessibilidade. Detetado na fase &laquo;estalido ocasional&raquo;,
          basta muitas vezes uma simples limpeza e lubrificação.
        </p>

        <h2>O compressor do AC</h2>
        <p>
          O compressor pode produzir vários sons. Um estalido seco ao
          engatar o botão AC indica uma embraiagem magnética gasta. Um
          ronronar rouco contínuo indica os rolamentos internos do
          compressor cansados. Um assobio agudo durante a regulação
          indica muitas vezes uma válvula de expansão entupida. As três
          assinaturas têm zonas espetrais bem distintas que a análise de
          138 características isola. Orçamento: 120 euros para uma
          embraiagem, 400 a 900 euros para um compressor completo.
        </p>

        <h2>Porque detetar cedo faz a diferença</h2>
        <p>
          Um compressor que começa a fatigar-se força o circuito de
          refrigerante a aquecer mais, o que degrada o óleo, que desgasta
          mais rápido as juntas, que criam uma microfuga, que faz girar
          mais o compressor, que aquece ainda mais. Em seis meses passa
          de um assobio para uma recarga de gás É uma substituição de
          compressor É uma desinfeção por bolores no evaporador. Fatura
          total da inação: 1100 euros. Fatura de uma intervenção ao
          primeiro sinal: 180 euros.
        </p>

        <h2>SVM 7 classes e a ventilação</h2>
        <p>
          A classe &laquo;ventilação&raquo; do nosso modelo de habitáculo e
          uma das mais precisas porque os seus ruídos são muito
          característicos e pouco misturados com o resto. No nosso
          conjunto de teste ultrapassa os 80&nbsp;% de precisão individual
          (enquanto a precisão global das 7 classes e de 75,05&nbsp;%). É
          uma classe onde pode confiar no diagnóstico mesmo com uma
          única medição.
        </p>

        <h2>Para ir mais longe</h2>
        <p>
          Complete a leitura com os{" "}
          <Link href="/pt/blog/7-bruits-habitacle-jamais-ignorer">
            7 ruídos a nunca ignorar
          </Link>{" "}
          e o{" "}
          <Link href="/pt/blog/controle-preventif-son-eviter-facture-cascade">
            scan preventivo antes da fatura em cascata
          </Link>
          . Se o seu assobio for acompanhado por um código{" "}
          <Link href="/pt/codes/p0128">P0128</Link>{" "}
          (temperatura do motor baixa), e possivelmente o termóstato que
          mantém o circuito demasiado frio, forçando a ventilação a
          trabalhar mais para compensar o desembaciamento.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
