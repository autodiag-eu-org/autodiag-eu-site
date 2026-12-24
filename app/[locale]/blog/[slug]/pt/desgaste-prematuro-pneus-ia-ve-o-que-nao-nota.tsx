import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticlePTDesgastePrematuroPneus() {
  const faq: FaqItem[] = [
    {
      q: "Porque os meus pneus se gastam mais depressa de um lado?",
      a: "Um desgaste assimétrico indica quase sempre um problema de geometria, paralelismo ou amortecedor cansado que faz a roda saltar em vez de a pousar. Também pode ser um rolamento de roda com folga. Em todos os casos, a causa e mecânica e esta para montante do pneu.",
    },
    {
      q: "Como o scan sonoro deteta o desgaste dos pneus?",
      a: "Um pneu gasto em serra ou em cúpula produz uma assinatura acústica muito particular: um ronco ritmado modulado pela velocidade, que sobe em torno dos 200-600&nbsp;Hz com harmónicos. O scan sonoro do habitáculo (função em beta) pode assinala-lo.",
    },
    {
      q: "Um pneu gasto destrói realmente outras peças?",
      a: "Sim, e em cascata. Um pneu com desgaste assimétrico gera vibrações que fadigam o amortecedor, a rotula e a cremalheira. Ver também o artigo sobre o desgaste invisível e o apoio do motor.",
    },
    {
      q: "Até que profundidade de sulco posso rodar legalmente?",
      a: "1,6&nbsp;mm e o mínimo legal na UE. Mas abaixo de 3&nbsp;mm, a aderência em piso molhado cai dramaticamente. Nos recomendamos substituir aos 3&nbsp;mm em vez de esperar pelo mínimo legal.",
    },
    {
      q: "A pressão certa muda realmente a longevidade?",
      a: "Enormemente. Uma subinflacao de 20&nbsp;% encurta a vida útil em 30 a 40&nbsp;%. Verifique mensalmente a frio, de preferência numa bomba aferida, e respeite o valor indicado na porta do condutor ou no tampão do combustível.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="pt"
        title="Desgaste prematuro dos pneus: a IA vê o que você não nota"
        date="2026-04-13"
        author="AutoDiag EU"
        readingTime={9}
        category="Pneus e geometria"
      >
        <p>
          Os pneus são o único ponto de contacto do seu carro com a
          estrada. Quatro zonas do tamanho de uma mão que sustentam mais
          de uma tonelada a 120&nbsp;km/h. E no entanto são uma das peças
          mais negligenciadas. Não porque os condutores sejam descuidados,
          mas porque o desgaste começa de forma imperceptivel, numa zona
          que raramente se olha.
        </p>

        <h2>A verdadeira história do desgaste prematuro</h2>
        <p>
          Um pneu novo tem um sulco de 8&nbsp;mm. Degrada-se em media
          1&nbsp;mm por 15&nbsp;000&nbsp;km em utilização normal. Isto e
          a teoria. Na pratica, um em quatro condutores vê os pneus a
          gastar-se duas vezes mais depressa que a teoria, sem perceber
          porque. A resposta esta quase sempre para montante do pneu:
          amortecedor, geometria, pressão.
        </p>

        <h2>Os quatro tipos de desgaste anormal e os seus culpados</h2>
        <p>
          Desgaste central: subinflacao. Desgaste nos dois bordos:
          sobreinflacao. Desgaste só no bordo interior: paralelismo
          negativo (toe-in). Desgaste em cúpula ou serra: amortecedor
          cansado que faz a roda saltar.
        </p>

        <h2>O que o scan sonoro deteta no habitáculo</h2>
        <p>
          Um pneu com desgaste em serra emite um ronco característico
          que varia com a velocidade, tipicamente entre 200 e 600&nbsp;Hz,
          com harmónicos subtis. O scan sonoro do habitáculo (função em beta) pode assinalar esse ruído, mesmo que já não o ouça conscientemente.
        </p>

        <h2>A cascata de danos colaterais</h2>
        <p>
          Um pneu com desgaste anormal gera microvibracoes continuas.
          Essas vibrações são absorvidas pelas rotulas, pelas bielas de
          barra estabilizadora, pelo rolamento, pela cremalheira. Em
          20&nbsp;000&nbsp;km, o que começou com 2&nbsp;mm de desgaste
          irregular transformou-se em 4 peças desgastadas prematuramente.
          Fatura total: 1400&nbsp;EUR contra 180&nbsp;EUR se tivesse
          trocado o amortecedor a tempo.
        </p>

        <h2>A revisão mensal visual que toda a gente deveria fazer</h2>
        <p>
          Passe a mão na superfície do pneu, perpendicular ao sentido da
          marcha. Se sentir serra ou cúpulas, há um problema. Controle a
          profundidade do sulco com uma moeda. Verifique a pressão.
          Observe eventuais cortes ou saliências na banda lateral. Cinco
          minutos por mês, zero custo.
        </p>

        <h2>Quando o scan sonoro vale mais que o ouvido</h2>
        <p>
          O problema com o ouvido humano nesta tarefa especifica e a
          frequência. Entre 200 e 600&nbsp;Hz, o ouvido esta dominado
          pelo ruído do motor, do vento e da estrada. Uma subida
          progressiva de 3&nbsp;dB na assinatura do pneu passa
          totalmente despercebida. Uma gravação regular ajuda a reparar nessa mudança.
        </p>

        <h2>Para ir mais longe</h2>
        <p>
          Leia o artigo sobre o{" "}
          
          desgaste invisível em cascata
          {" "}
          e o{" "}
          
          controlo preventivo por som
          
          .
        </p>
      </ArticleLayoutV2>
    </>
  );
}
