import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticlePT7RuidosHabitaculo() {
  const faq: FaqItem[] = [
    {
      q: "Quais são os ruídos de habitáculo mais perigosos de ignorar?",
      a: "O estalido da direção numa rotunda, o ronco do rolamento que sobe com a velocidade, e o estalido seco de suspensão nas lombas. Estes três tocam diretamente na estabilidade e podem virar perda de controlo se deixar correr.",
    },
    {
      q: "O meu ouvido já se habituou ao barulho, e grave?",
      a: "Sim, e é exatamente por isso que o Scan Sonoro existe. O cérebro humano filtra automaticamente os sons repetidos diariamente, um fenómeno chamado adaptação auditiva. A IA não se adapta: compara o seu habitáculo ao modelo SVM 7 classes treinado a 75,05&nbsp;% de precisão sobre 138 características.",
    },
    {
      q: "Com que frequência devo escanear o meu habitáculo?",
      a: "Um scan por mês chega para detetar tendências. Se um rangido começar a subir em confiança de um mês para o outro, e o sinal para agir antes da visita à oficina.",
    },
    {
      q: "O scan faz-se a andar ou parado?",
      a: "A ANDAR, e todo o interesse. Muitos ruídos de habitáculo só aparecem em carga: rolamento que ronca a 70&nbsp;km/h, estalido de amortecedor nas juntas do asfalto, assobio de climatização a ventilação máxima. A app grava vários segundos em condições reais.",
    },
    {
      q: "Qual a diferença com o scan do motor?",
      a: "O scan do motor analisa o compartimento técnico (11 classes, batida, turbo, correia). O scan do habitáculo analisa o que ouve no lugar do condutor: suspensão, rolamentos, travões, direção, climatização. Os dois completam-se.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="pt"
        title="7 ruídos de habitáculo a nunca ignorar"
        date="2026-04-12"
        author="AutoDiag EU"
        readingTime={9}
        category="Scan sonoro do habitáculo"
      >
        <p>
          Conhece aquele momento em que, passadas duas semanas de
          condução, já não repara no pequeno clique na curva a esquerda
          nem no ligeiro zumbido a 90&nbsp;km/h. O seu cérebro classificou-os
          como ruídos normais. O problema é que o seu carro não os
          considera normais. Está a avisá-lo, mas você já não ouve. Aqui
          ficam os sete ruídos de habitáculo que nunca deve deixar passar.
        </p>

        <h2>1. O rangido de travão</h2>
        <p>
          Um assobio agudo quando carrega no pedal: e o indicador de
          desgaste mecânico das pastilhas a raspar o disco. Quando chega,
          restam em geral entre 500 e 2000&nbsp;km antes do metal contra
          metal. Deixar correr destrói o disco (mais 200 a 400&nbsp;EUR) e
          por vezes a pinça. O Scan Sonoro reconhece a assinatura
          espectral nas primeiras saídas.
        </p>

        <h2>2. O estalido seco nas lombas</h2>
        <p>
          Um &laquo;tac&raquo; limpo quando passa uma lomba ou uma tampa
          de saneamento: suspensão. Mais precisamente, um silent bloc
          cansado, uma biela de barra estabilizadora morta ou um batente
          de amortecedor que bate. Na nossa base, cai na classe
          &laquo;suspensão&raquo; com assinatura nítida nas baixas
          frequências.
        </p>

        <h2>3. O ronco que sobe com a velocidade</h2>
        <p>
          Se o ruído amplifica de 50 a 90&nbsp;km/h e muda de intensidade
          quando roda ligeiramente o volante, tem um rolamento de roda. E
          ponto de reprovação na IPO em Portugal, e mais grave: um
          rolamento que solta em movimento pode bloquear a roda. O Scan
          Sonoro capta essa modulação que o ouvido humano, sentado com a
          rádio ligada, já não trata.
        </p>

        <h2>4. O estalido de direção</h2>
        <p>
          Um clique repetitivo quando vira a fundo parado ou num parque,
          e frequentemente uma junta de transmissão. Um estalido mais
          seco em retoma, e uma rótula de direção. É um ruído baco nas
          curvas apertadas, e a cremalheira a ganhar folga. Três peças,
          três assinaturas, três custos entre 80 e 900&nbsp;EUR.
        </p>

        <h2>5. O assobio de ventilação</h2>
        <p>
          Não perigoso para a estabilidade, mas revelador. Um assobio
          constante do ventilador anuncia um filtro de habitáculo
          entupido ou um rolamento de turbina a partir. Mais subtil: um
          estalido ao engatar o compressor do ar indica um acoplamento
          magnético gasto, precursor de 800&nbsp;EUR de fatura.
        </p>

        <h2>6. O ronco de pneu assimétrico</h2>
        <p>
          Um pneu gasto em serra produz um ronco particular que varia
          quando muda de faixa. Em geral sinal de amortecedor cansado que
          faz a roda saltar em vez de a pousar no solo. E o início do
          efeito cascata: amortecedor morto destrói o pneu, pneu gasto
          mata a geometria, geometria arruína a cremalheira. Um
          amortecedor a 180&nbsp;EUR evita 1400&nbsp;EUR de fatura total.
        </p>

        <h2>7. O tique-taque a velocidade constante</h2>
        <p>
          Um pequeno tique-taque regular a 80&nbsp;km/h em estrada plana,
          que desaparece ao travar, e muitas vezes uma pedra encravada na
          escultura do pneu. Benigno. O mesmo tique-taque que continua ao
          travar e uma pinça que já não aperta direito. O Scan Sonoro faz
          a diferença graças as 138 características extraídas do áudio.
        </p>

        <h2>Porque uma IA vê o que você já não vê</h2>
        <p>
          O cérebro humano adapta a sua filtragem aos ruídos recorrentes.
          É um mecanismo de economia cognitiva. A IA não se adapta. Cada
          scan e comparado friamente ao modelo SVM 7 classes a 16&nbsp;kHz,
          treinado em centenas de gravações etiquetadas. Diz-lhe
          objetivamente se o ruído subiu de um mês para o outro.
        </p>

        <h2>Para ir mais longe</h2>
        <p>
          Aprofunde cada ruído nos artigos dedicados e, se aparecer um
          código{" "}
          <Link href="/pt/codes/p0325">P0325</Link>{" "}
          (sensor de batida) após um scan, a causa vem de mais fundo que
          a suspensão.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
