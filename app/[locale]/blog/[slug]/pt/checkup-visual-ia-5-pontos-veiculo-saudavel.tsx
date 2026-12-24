import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticlePTCheckup5Pontos() {
  const faq: FaqItem[] = [
    {
      q: "Quanto tempo demora o check-up visual em cinco pontos?",
      a: "Cinco minutos se seguir o protocolo, dez se for a primeira vez. A app guia ponto a ponto, reconhece cada captura e confirma quando a imagem e utilizável. E menos do que demora a atestar o deposito.",
    },
    {
      q: "Com que frequência devo fazê-lo?",
      a: "Uma vez por mês em uso diário. A cada quinze dias se circula muito ou o veiculo tem mais de doze anos. Antes de uma viagem longa e a rotina mais rentável que pode fazer &mdash; cinco minutos para detetar um problema que lhe teria estragado a viagem.",
    },
    {
      q: "Precisa de material especial?",
      a: "Apenas um telemóvel e uma lanterna para zonas escuras (a do telemóvel chega). Um cartão branco A4 ajuda com as fugas mas não e obrigatório. Sem ferramentas, sem desmontagem.",
    },
    {
      q: "O que faz a app com as minhas fotos?",
      a: "São analisadas no servidor, o resultado volta como diagnóstico e as imagens são apagadas em 48&nbsp;horas salvo se autorizar a conservação para melhorar o modelo. Fica apenas com o relatório, não com as fotos.",
    },
    {
      q: "O check-up deteta tudo?",
      a: "Deteta o que e visível do exterior. Para avarias eletrónicas ou problemas internos do motor e preciso combinar com scan OBD2 ou Scan Sonoro. As três tecnologias completam-se e cobrem em conjunto mais de 90&nbsp;% das avarias comuns.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="pt"
        title="Check-up visual IA em cinco pontos: manter o seu veiculo saudável"
        date="2026-04-13"
        author="AutoDiag EU"
        readingTime={8}
        category="Prevencao"
      >
        <p>
          A melhor avaria e aquela que apanha antes de se tornar
          avaria. Não e um slogan, e uma verdade económica: uma
          reparação antecipada custa em media quatro vezes menos do
          que uma de urgência. O problema e que a maioria não sabe
          onde olhar nem quando. O check-up visual em cinco pontos e
          a rotina que desenhamos exatamente para isso: cinco minutos,
          cinco zonas, um telemóvel e a Visão IA a fazer o trabalho
          de perito.
        </p>

        <h2>Ponto 1: o chão sob o carro</h2>
        <p>
          Estacione sobre piso claro e seco, espere pelo menos duas
          horas. Agache-se a um metro e fotografe a zona sob o bloco
          motor. Depois outra sob a caixa de velocidades. A IA procura
          três coisas: uma mancha visível, uma diferença em relação a
          capturas anteriores, uma cor invulgar. Se não aparecer nada,
          passa ao ponto 2 em dez segundos. Se aparecer algo, tem o
          detalhe completo: liquido provável, gravidade, ação
          recomendada. Esta etapa e tratada em profundidade no artigo{" "}
          <Link href="/pt/blog/visao-ia-detetar-fugas-sob-carro-telemovel">
            deteção de fugas com Visão IA
          </Link>
          .
        </p>

        <h2>Ponto 2: os pneus</h2>
        <p>
          Uma foto por pneu, perpendicular ao piso de rolamento. O
          modelo mede a profundidade residual nos sulcos, deteta
          padrões anormais (centro, ombros, bordos, cupping), compara
          com o histórico e alerta se um se desvia. Esta etapa paga-se
          rapidamente: um pneu mal calibrado detetado a tempo evita
          duzentos euros de troca prematura. Método detalhado no
          artigo dedicado ao{" "}
          <Link href="/pt/blog/desgaste-prematuro-pneus-ia-ve-o-que-nao-nota">
            desgaste prematuro de pneus
          </Link>
          .
        </p>

        <h2>Ponto 3: as pastilhas através das jantes</h2>
        <p>
          Vire o volante até ao máximo para expor a pastilha dianteira
          direita, passe o telemóvel entre os raios, ligue a lanterna,
          tire a foto. Depois igual a esquerda. A Visão IA mede a
          espessura residual, deteta riscos no disco (aspeto estriado),
          inícios de vitrificação e marcas de sobreaquecimento (tom
          azulado que denuncia sobreaquecimento). Uma pastilha abaixo
          de 3&nbsp;mm dispara alerta vermelho: cerca de 2000&nbsp;km
          de autonomia restante. A 6&nbsp;mm e verde. Esta medida
          precisa evita surpresas numa viagem longa. Detalhes em{" "}
          <Link href="/pt/blog/desgaste-pastilhas-discos-visao-ia-deteta">
            desgaste de pastilhas e discos detetado pela Visão IA
          </Link>
          .
        </p>

        <h2>Ponto 4: sob o capot</h2>
        <p>
          Abra o capot. Quatro fotos: a tampa de óleo com a vareta
          retirada para verificar o nível, o vaso de expansão do
          refrigerante, o reservatório do liquido de travões e uma
          vista geral das correias visíveis. A IA mede níveis pela
          posição do liquido nos reservatórios translúcidos, deteta
          microfissuras nascentes em correias auxiliares, vê vestígios
          de escorrência numa manga. Se o refrigerante passou de verde
          franco a castanho ferrugem, e sinal de contaminação a
          vigiar. Se o óleo esta opaco na vareta, mudança atrasada.
          Quatro fotos, quatro verificações.
        </p>

        <h2>Ponto 5: a iluminação exterior</h2>
        <p>
          Peça a alguém que ligue sucessivamente médios, máximos,
          piscas e luzes de travão. Para os travões basta um pé no
          pedal se estiver sozinho. Uma foto de frente, uma de três
          quartos, uma de trás. A IA conta as fontes luminosas
          ativas, deteta uma lâmpada fundida, sinaliza assimetria de
          potência (um farol mais amarelo que o outro&nbsp;= lâmpada
          em fim de vida). Uma lâmpada fundida e motivo de reprovação
          na IPO, e e a coisa mais fácil de resolver antes do dia.
        </p>

        <h2>O relatório sintético</h2>
        <p>
          No fim dos cinco pontos a app gera um relatório único com
          código de cores: verde se tudo bem, laranja se um ponto
          pede vigilância, vermelho se um ponto exige ação. O
          relatório e arquivado no histórico do seu veiculo. Mês a
          mês vê as curvas: profundidade do pneu a descer, espessura
          de pastilha a diminuir, níveis a oscilar. No dia em que
          uma curva entra em zona anormal, esta avisado antes mesmo
          de notar alguma coisa.
        </p>

        <h2>A combinação que cobre 90&nbsp;%</h2>
        <p>
          O check-up visual não e uma ferramenta isolada. Faz parte
          de uma tríade: Visão IA para o exterior, Scan Sonoro para
          os ruídos (ver{" "}
          
          as 11 avarias detetáveis pelo som
          
          ), scan OBD2 para a eletrónica (ver{" "}
          <Link href="/pt/codes/p0171">
            código P0171 e códigos de mistura pobre
          </Link>
          ). Em conjunto cobrem mais de 90&nbsp;% das avarias comuns
          dos veículos europeus em fase precoce, onde a reparação
          ainda e acessível. Cinco minutos por mês no visual, três no
          sonoro, dois no eletrónico. Dez minutos mensais que poupam
          em media 800&nbsp;EUR por ano segundo os nossos dados de
          campo.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
