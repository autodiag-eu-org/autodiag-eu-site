import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticlePT2_ComprarCarroUsadoLista() {
  const faq: FaqItem[] = [
    { q: "O que é mais importante antes de comprar?", a: "O arranque a frio e os documentos. Peça ao vendedor que não ligue o motor antes da sua visita. Muitos ruídos e fumos só aparecem a frio." },
    { q: "Como sei se acabaram de apagar os códigos de erro?", a: "Pelos testes internos do motor, os monitores. Depois de apagados os códigos, ficam por concluir e precisam de vários trajetos para terminar. Se houver muitos pendentes, pergunte porquê: desligar a bateria também os reinicia." },
    { q: "Como confirmo os quilómetros?", a: "Peça ao IMT o relatório das inspeções do veículo: mostra se passou ou reprovou e os quilómetros registados em cada inspeção. Basta a matrícula. Compare com o livro de revisões e as faturas. Os números têm de subir com o tempo." },
    { q: "Vale a pena uma verificação na oficina?", a: "Sim, sobretudo se o carro for caro ou se algo não bater certo. No elevador, um profissional vê ferrugem, fugas e marcas de acidente que na rua não se veem. Se o vendedor recusar, já tem uma resposta." },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="pt"
        title={"Comprar um carro usado: a lista para a visita"}
        date="2026-12-29"
        author="AutoDiag EU"
        readingTime={3}
        category={"Compra de usado"}
      >
        <p>{"Boas fotografias dizem pouco. Com uma ordem fixa precisa de cerca de uma hora e não se esquece de nada."}</p>
        <h2>{"Antes de ir"}</h2>
        <p>{"Pergunte pela última inspeção, pelo número de proprietários, por acidentes e pela distribuição. Peça o "}<Link href="/pt/blog/numero-chassis-vin-ler">{"número de chassis"}</Link>{". O relatório das inspeções pede-se através do gov.pt ou do IMT. A certidão do registo automóvel mostra se há penhoras ou reserva de propriedade."}</p>
        <h2>{"Carroçaria à luz do dia"}</h2>
        <p>{"Tons diferentes, folgas desiguais entre painéis ou restos de tinta nas borrachas indicam uma reparação. Não é motivo para desistir, mas deve ficar escrito. Procure ferrugem nas embaladeiras, nas cavas das rodas e na parte de baixo das portas. Se cheirar a humidade, levante os tapetes."}</p>
        <h2>{"Pneus e travões"}</h2>
        <p>{"Quatro pneus iguais e com desgaste uniforme são bom sinal. Se gastam de um lado, desconfie da suspensão ou do alinhamento. Os quatro algarismos do código DOT indicam a semana e o ano de fabrico."}</p>
        <h2>{"O arranque a frio"}</h2>
        <p>{"Ouça e observe bem os primeiros 30 segundos. Uma chocalhada que não passa, fumo azul ou um ralenti irregular pedem explicação. O vapor branco num dia frio é normal se desaparecer depressa. Ao ligar a ignição, todas as luzes avisadoras devem acender por instantes: se uma não acende, pode ter sido anulada."}</p>
        <h2>{"Ler os códigos"}</h2>
        <p>{"Com um adaptador OBD2 vê os códigos guardados e pendentes, os testes internos e valores como a correção da mistura. Em muitos carros, o airbag, o ABS e a eletrónica de conforto não se leem com aparelhos simples. Como fazer: "}<Link href="/pt/blog/ler-codigos-obd2-com-telemovel">{"ler códigos OBD2 com o telemóvel"}</Link>{"."}</p>
        <h2>{"O teste na estrada"}</h2>
        <ul>
          <li>{"Pelo menos 20 minutos, cidade e via rápida."}</li>
          <li>{"O carro foge para um lado ao travar? O volante vibra?"}</li>
          <li>{"Todas as mudanças entram bem? A embraiagem patina ao acelerar numa mudança alta?"}</li>
          <li>{"O ar condicionado arrefece? Os vidros funcionam todos?"}</li>
          <li>{"No fim, desligue o motor, espere um pouco, volte a ligar e olhe para debaixo do carro."}</li>
        </ul>
        <h2>{"Documentos e contrato"}</h2>
        <p>{"Documento Único Automóvel, ficha da última inspeção, livro de revisões e faturas. O número de chassis do carro tem de coincidir com os documentos. Escreva no contrato os defeitos conhecidos, os quilómetros e se houve acidentes."}</p>
        <h2>{"Quando ir embora"}</h2>
        <p>{"Pressa, documentos em falta, um chassis que não coincide ou um motor já quente quando tinha pedido o contrário: passe ao anúncio seguinte."}</p>
      </ArticleLayoutV2>
    </>
  );
}
