import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticlePT2_NumeroChassisVinLer() {
  const faq: FaqItem[] = [
    { q: "Onde está o número de chassis?", a: "No Documento Único Automóvel, campo E. No carro, muitas vezes atrás do para-brisas do lado do condutor, na placa do fabricante, no pilar da porta ou no motor, e gravado na carroçaria." },
    { q: "O número contém o histórico do carro?", a: "Não. Identifica o carro, não o seu passado. As inspeções e os quilómetros pedem-se ao IMT." },
    { q: "É perigoso dar o número?", a: "O fabricante ou a oficina precisam dele. Não o publique junto com o seu nome e morada, por exemplo num anúncio." },
    { q: "E se não coincidir com os documentos?", a: "Não compre. Pode ser um carro roubado ou adulterado. Em caso de dúvida, fale com o IMT ou com a polícia." },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="pt"
        title={"Número de chassis (VIN): onde está e o que diz"}
        date="2026-12-29"
        author="AutoDiag EU"
        readingTime={3}
        category={"Compra de usado"}
      >
        <p>{"O número de chassis, ou quadro, chamado VIN em inglês, tem 17 caracteres. Não leva as letras I, O nem Q, para não se confundirem com o 1 e o 0."}</p>
        <h2>{"Como é formado"}</h2>
        <ul>
          <li><strong>{"Caracteres 1 a 3:"}</strong>{" fabricante e região. VF1 corresponde à Renault, WVW à Volkswagen, VF3 à Peugeot."}</li>
          <li><strong>{"Caracteres 4 a 9:"}</strong>{" modelo e versão. Cada fabricante usa-os à sua maneira e alguns preenchem espaços com a letra Z."}</li>
          <li><strong>{"Caracteres 10 a 17:"}</strong>{" entre outros dados, a fábrica e o número de série."}</li>
        </ul>
        <p>{"Em muitas marcas, o décimo caráter indica o ano do modelo. Na Europa não é obrigatório. Para a idade do carro, confie nos documentos."}</p>
        <h2>{"Antes de comprar usado"}</h2>
        <ul>
          <li>{"Compare o número da carroçaria, o do para-brisas e o dos documentos."}</li>
          <li>{"Desconfie de riscos, rebites novos ou zonas repintadas."}</li>
          <li>{"Peça o relatório das inspeções ao IMT ou no gov.pt: mostra as inspeções feitas, o resultado e os quilómetros. Basta a matrícula."}</li>
          <li>{"Peça a certidão do registo automóvel para ver se há penhoras ou reserva de propriedade."}</li>
          <li>{"Pergunte ao fabricante se há campanhas de recolha por fazer."}</li>
        </ul>
        <p>{"Num carro importado, o relatório do IMT só mostra as inspeções feitas em Portugal. Nenhum histórico é completo: um acidente que ninguém declarou não aparece em lado nenhum. Continue com a "}<Link href="/pt/blog/comprar-carro-usado-lista">{"lista para comprar usado"}</Link>{"."}</p>
        <h2>{"Pedir bem as peças"}</h2>
        <p>{"O mesmo modelo pode ter vários travões, filtros ou sensores. Com o número de chassis, a loja encontra a peça exata. Tenha-o à mão em cada encomenda."}</p>
        <h2>{"O número no AutoDiag EU"}</h2>
        <p>{"Na beta, é o utilizador que escreve o número de chassis. A app reconhece a marca e, se possível, o modelo e o ano. Muitos carros também o dão pela tomada OBD2; os antigos, muitas vezes, não. A app não fornece o histórico do veículo."}</p>
      </ArticleLayoutV2>
    </>
  );
}
