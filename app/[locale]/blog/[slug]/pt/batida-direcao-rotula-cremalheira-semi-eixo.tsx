import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticlePTBatidaDirecao() {
  const faq: FaqItem[] = [
    {
      q: "Uma batida na direção e perigosa?",
      a: "Sim, potencialmente. Uma rotula que cede em movimento liberta a roda do eixo de viragem e torna o veiculo incontrolável. E uma das poucas avarias que pode provocar um acidente imediato sem aviso prévio.",
    },
    {
      q: "Como distinguir semi-eixo, rotula e cremalheira de ouvido?",
      a: "Semi-eixo: clique-clique-clique rápido em curva apertada a baixa velocidade (parque). Rotula: &laquo;toc&raquo; seco ao passar uma lomba ou a travar. Cremalheira: batida mate no volante em linha reta numa estrada irregular. As três tem assinaturas espetrais bem diferenciadas que a IA isola com 138 características.",
    },
    {
      q: "Posso conduzir alguns dias com uma rotula a bater?",
      a: "E de evitar. Uma rotula anunciadora pode durar dois meses ou ceder amanhã, não há forma fiável de saber. A reparação custa 90 a 180 euros, o potencial acidente custa infinitamente mais.",
    },
    {
      q: "Uma cremalheira pode ser reparada ou tem de ser substituída?",
      a: "Na maioria dos modelos europeus modernos e uma troca padrão. Só alguns veículos de coleção ou comerciais guardam cremalheiras desmontáveis. Orçamento típico: 600 a 1200 euros montada.",
    },
    {
      q: "O Scan Sonoro funciona rodando o volante parado?",
      a: "Sim para detetar semi-eixos gastos, menos bem para rotulas que precisam de carga dinâmica. O melhor protocolo e um scan misto: dez segundos parado rodando o volante a fundo, depois trinta segundos a rodar em estrada variada.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="pt"
        title="Batida na direção: rotula, cremalheira ou semi-eixo?"
        date="2026-04-12"
        author="AutoDiag EU"
        readingTime={9}
        category="Seguranca"
      >
        <p>
          De todos os ruídos que um carro pode produzir, os que vem da
          direção são os que levo mais a sério. Não porque sejam os mais
          frequentes, mas porque anunciam peças que, ao cederem, tornam
          o veiculo incontrolável. Vejamos como identificar com precisão
          a fonte graças ao Scan Sonoro e a algum ouvido guiado.
        </p>

        <h2>O semi-eixo de transmissão</h2>
        <p>
          Se ouvir um &laquo;clique-clique-clique&raquo; rápido ao virar
          a fundo manobrando num parque, e um fole de semi-eixo rasgado.
          A massa escapou, a água e o pó entraram, as esferas do tripé
          gastam-se e criam esse ruído de roquete. No inicio não
          incomoda: a transmissão aguenta milhares de quilómetros. Ao
          fim de um certo tempo, as esferas desintegram-se e a
          transmissão parte. Custo só do fole: 80 euros montado. Custo
          de uma transmissão completa: 450 a 900 euros consoante o
          veiculo.
        </p>

        <h2>A rotula de direção</h2>
        <p>
          A rotula e a peça que liga a cremalheira a manga de eixo da
          roda. A sua folga manifesta-se por um &laquo;toc&raquo; seco e
          curto, geralmente ao passar uma junta de pavimento ou ao
          aliviar uma lomba. Particularidade: o ruído também se sente no
          volante, como um pequeno ressalto. A assinatura espetral e um
          impulso muito curto, de banda larga, com um pico entre
          600-1200 Hz. O SVM de habitáculo reconhece-a como classe
          &laquo;direção&raquo; com confiança tipicamente elevada quando
          a peça esta realmente gasta.
        </p>

        <h2>A cremalheira que ganha folga</h2>
        <p>
          Mais subtil, a cremalheira desgasta a sua engrenagem interna.
          Sintomas: ligeira vibração no volante a 80-90 km/h em estrada
          irregular, batida mate ao virar bruscamente, e por vezes uma
          pequena folga percetível ao mover o volante da direita para a
          esquerda com o motor desligado. A cremalheira ganha folga
          progressivamente ao longo de dezenas de milhares de
          quilómetros, e e exatamente a situação onde a adaptação
          auditiva do condutor faz mais mal: só se apercebe quando a
          folga se torna enorme.
        </p>

        <h2>O efeito em cascata do sistema de direção</h2>
        <p>
          Um semi-eixo gasto acaba por partir: o carro não roda,
          reboque 150 euros, transmissão 700 euros, mais eventualmente
          um apoio de caixa deformado pelo impacto, acrescente 200
          euros. Uma rotula gasta força a cremalheira a compensar a
          folga, o que desgasta mais rápido o seu pinhão: seis meses de
          rotula a bater podem transformar uma reparação de 120 euros
          em fatura de 900. E uma cremalheira com folga fatiga as
          rotulas em retorno &mdash; o feedback mecânico roda em loop
          até tudo ter de ser substituído ao mesmo tempo.
        </p>

        <h2>O protocolo de scan da direção</h2>
        <p>
          Para um scan eficaz recomendo uma sequência em três tempos.
          Primeiro três rotações de volante a fundo parado, com motor a
          trabalhar: deteta semi-eixos e pratos de amortecedor. Depois
          trinta segundos a rodar a baixa velocidade em estrada
          ligeiramente irregular com duas ou três manobras de
          estacionamento: deteta as rotulas. Por fim trinta segundos em
          linha reta a 90 km/h em estrada variada: deteta a cremalheira
          e os rolamentos de coluna. Uma única gravação continua basta.
        </p>

        <h2>SVM e escuta objetiva</h2>
        <p>
          O modelo SVM de 7 classes, amostrado a 16 kHz, e capaz de
          separar as três fontes em 75&nbsp;% dos casos. Quando a
          confiança &laquo;direção&raquo; sai a 70&nbsp;% ou mais, e
          preciso agir. Quando está a 30-50&nbsp;%, vigiar no próximo
          scan. O mais útil continua a ser a comparação longitudinal:
          se a confiança sobe de um mês para outro, e o sinal de
          alarme objetivo que o seu ouvido, habituado ao ruído, jamais
          lhe dará.
        </p>

        <h2>Para ir mais longe</h2>
        <p>
          Leia também o nosso artigo sobre o{" "}
          <Link href="/pt/blog/bruit-suspension-ia-identifie-amortisseur">
            ruído de suspensão
          </Link>{" "}
          (muitas vezes confundido com a direção) e sobre o{" "}
          <Link href="/pt/blog/bruit-roulement-roue-detecter-usure-avant-ct">
            rolamento de roda
          </Link>{" "}
          (que pode imitar uma rotula). Para um problema elétrico de
          direção assistida, um código{" "}
          <Link href="/pt/codes/p0171">P0171</Link>{" "}
          associado a uma bomba hidráulica barulhenta pode orientar
          para uma entrada de ar no motor que falseia o ralenti.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
