import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticlePTCorrosaoVisaoIA() {
  const faq: FaqItem[] = [
    {
      q: "Diferença entre ferrugem de superfície e ferrugem estrutural?",
      a: "A ferrugem de superfície e uma oxidação castanha limitada a camada mais externa do metal: sai a escova e repara-se com tratamento anti-ferrugem. A ferrugem estrutural ataca a espessura da chapa, provoca perfurações, fragiliza a peça e torna-se motivo de reprovação na IPO. A Visão IA classifica em quatro níveis para saber se tem seis meses ou nenhum.",
    },
    {
      q: "Que zonas fotografar com prioridade?",
      a: "O triângulo ferrugem de um carro europeu: bases laterais, passagens de roda traseiras, fundo do piso, travessa traseira, silentblocks do trem, e todos os pontos de fixação da suspensão. Junte as tubagens de travão metálicas que correm ao longo do chassi: um ponto de corrosão sobre elas implica reprovação imediata.",
    },
    {
      q: "O meu carro de 15 anos vai reprovar na IPO obrigatoriamente?",
      a: "Não, muitos veículos de 15 a 20 anos passam sem problema se a corrosão for vigiada. O problema chega quando foi ignorada. Um controlo Visão IA de seis em seis meses deteta a propagação cedo e permite tratamento por 80 a 150&nbsp;EUR em vez de reparação de chaparia por 600 a 1200&nbsp;EUR.",
    },
    {
      q: "A tinta a bolhar e sempre sinal de ferrugem ativa?",
      a: "Em 95&nbsp;% dos casos, sim. Uma bolha de tinta significa que por baixo um ponto de ferrugem incha e levanta a camada. A Visão IA deteta essas bolhas mesmo muito pequenas, por vezes invisíveis a olho nu, analisando variações de tom e reflexo na superfície pintada.",
    },
    {
      q: "Posso tratar eu a corrosão detetada?",
      a: "Para ferrugem nível 1 (superficial), sim: escovagem, conversor de ferrugem, tinta anti-ferrugem, 40&nbsp;EUR de materiais. Para níveis 2 e superiores, ou se a zona for estrutural (longarina, ponto de suspensão), a reparação deve ser feita por um chapeiro competente.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="pt"
        title="Detetar corrosão com Visão IA antes da IPO"
        date="2026-04-13"
        author="AutoDiag EU"
        readingTime={9}
        category="Prevencao"
      >
        <p>
          A ferrugem e o assassino silencioso dos veículos europeus.
          Em Franca, Alemanha, Bélgica ou Suíça, o inverno e o sal de
          estrada trabalham os seus fundos enquanto anda. Um ponto de
          ferrugem do tamanho de uma moeda de dois euros pode tornar-se,
          em dezoito meses sem ação, uma perfuração que reprova o seu
          carro na IPO. A Visão IA do AutoDiag EU identifica esses
          inícios de corrosão muito antes de serem irreversíveis.
        </p>

        <h2>Porque detetar cedo muda tudo</h2>
        <p>
          O mecanismo da ferrugem e exponencial. Um primeiro ponto de
          oxidação cria microporosidade que retém humidade, que
          estende a corrosão, que alarga a porosidade. Em seis meses
          dobra a superfície afetada. Em dezoito meses passa de
          ferrugem superficial (tratável com 80&nbsp;EUR de produtos) a
          ferrugem estrutural (soldadura e corte, 400 a
          1500&nbsp;EUR). Quando a vê a olho nu ao fechar a mala, já e
          tarde. A Visão IA vê os primeiros pontos quando ainda medem
          milímetros.
        </p>

        <h2>O triângulo da ferrugem</h2>
        <p>
          Nem todos os carros enferrujam nos mesmos sítios. Mas nove
          em cada dez tem as mesmas zonas sensíveis. As bases laterais
          primeiro, onde o sal projetado pelas rodas se acumula. As
          passagens de roda traseiras, onde a humidade fica presa
          atrás dos resguardos plásticos. Os fundos entre travessas,
          onde a condensação não seca. Os pontos de fixação dos trens
          rolantes, que combinam vibrações e humidade. Por fim, as
          tubagens de travão metálicas, o pesadelo da IPO: um ponto
          de corrosão profunda sobre uma tubagem de travão implica
          reprovação imediata e proibição de circular.
        </p>

        <h2>Quatro níveis, quatro decisões</h2>
        <p>
          O modelo Visão IA classifica cada foto em quatro níveis.
          Nível 1, ferrugem superficial: mancha castanha, sem inchaço,
          tratamento em casa por 40 a 80&nbsp;EUR. Nível 2, ferrugem
          ativa com inchaço: tinta a bolhar, inicio de descolamento,
          tratamento em chapeiro em 6 meses por 150 a 300&nbsp;EUR.
          Nível 3, perfuração iminente: chapa fina, a peça perde
          rigidez, intervenção em 3 meses obrigatória, 400 a
          800&nbsp;EUR. Nível 4, perfuração ou estrutural: a IPO
          reprova, intervenção imediata, 600 a 1500&nbsp;EUR conforme
          zona. Em cada nível, uma recomendação clara, sem zona
          cinzenta.
        </p>

        <h2>Uma história de Yaris e trem traseiro</h2>
        <p>
          Caso real: Toyota Yaris de 2012, 140000&nbsp;km, proprietário
          muito cuidadoso que lava todo mês. Ao fotografar sob o trem
          traseiro para um checkup de rotina, a Visão IA deteta um
          nível 2 num dos pontos de fixação da barra Panhard. O olho
          não via nada, só uma mancha castanha entre o preto sujo. O
          chapeiro confirma, trata a zona por 180&nbsp;EUR. Seis meses
          depois, mesma zona, mesma foto: nível 1, estabilizado.
          Custo evitado: cerca de 700&nbsp;EUR de substituição de
          barra se a peça tivesse cedido em andamento.
        </p>

        <h2>A comparação antes-depois</h2>
        <p>
          A verdadeira força da Visão IA não e uma foto isolada, e a
          série. Fotografa as mesmas zonas a cada seis meses, o
          sistema compara o histórico e alerta quando uma zona
          progride um nível. Essa progressão e muito mais informativa
          do que um estado instantâneo: uma corrosão nível 1 estável
          há três anos não e urgente. Uma corrosão nível 1 que passou
          a nível 2 em seis meses e um alerta. O tempo e um dado de
          entrada.
        </p>

        <h2>O que a IPO realmente olha</h2>
        <p>
          Numa{" "}
          <Link href="/pt/blog/preparar-ipo-diesel-2026-guia">
            IPO 2026
          </Link>
          , o inspetor dispõe de uma grelha precisa. Os defeitos
          maiores por corrosão são: corrosão perfurante em zona
          estrutural, corrosão em tubagem de travão ou fixação de
          suspensão, perfuração de longarina ou travessa. Antecipando
          esses pontos dois meses antes com Visão IA, chega a IPO com
          os tratamentos feitos. O inspetor constata, marca, sai com
          o autocolante.
        </p>

        <h2>A higiene do controlo periódico</h2>
        <p>
          Um controlo Visão IA das zonas sensíveis demora dez minutos
          de seis em seis meses. Oito fotos: base lateral direita,
          esquerda, passagem de roda traseira direita, esquerda, sob
          trem dianteiro, sob trem traseiro, e duas fotos as tubagens
          de travão visíveis. A app guia-o, reconhece os ângulos e
          sinaliza se a foto não esta suficientemente nítida. Dez
          minutos, duas vezes por ano. Combinado com o{" "}
          <Link href="/pt/blog/checkup-visual-ia-5-pontos-veiculo-saudavel">
            checkup visual em cinco pontos
          </Link>{" "}
          e um scan OBD2 mensal, mantém o seu carro a distância total
          da quebra imprevista.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
