import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticlePTScanearMatricula() {
  const faq: FaqItem[] = [
    {
      q: "Quanto tempo demora o scan de uma matricula?",
      a: "Menos de dois segundos em condições normais. O OCR lê os caracteres, consulta a base europeia e devolve marca, modelo, ano, cilindrada e combustível. Se a luz estiver ma ou a matricula suja, o tempo pode subir para quatro segundos mas o resultado continua fiável a mais de 95&nbsp;%.",
    },
    {
      q: "O scan de matricula funciona em todos os países europeus?",
      a: "Funciona nos formatos padrão da UE mais Suíça e Reino Unido. Algumas matriculas personalizadas ou diplomáticas não devolvem dados técnicos, mas o OCR identifica corretamente os caracteres. As bases técnicas estão cobertas para Franca, Alemanha, Bélgica, Espanha, Itália, Portugal, Reino Unido, Países Baixos e Suíça.",
    },
    {
      q: "Posso scanear a matricula de um carro que quero comprar em segunda mão?",
      a: "E precisamente o uso principal. Chega em frente do veiculo, scaneia a matricula, compara instantaneamente com o anuncio. Marca, modelo, ano, energia: tudo tem de bater certo. Se o anuncio diz gasolina e a base diz gasóleo, vira costas antes mesmo de discutir o preço.",
    },
    {
      q: "A Visão IA deteta se uma matricula foi manipulada?",
      a: "Deteta as incoerências básicas: formato não conforme ao pais declarado, caracteres mal alinhados, fundo anormal. Mas não substitui uma verificação administrativa completa. Para uma transação, exija sempre o documento único e o certificado de penhor como complemento.",
    },
    {
      q: "Os dados recuperados incluem a quilometragem e o histórico?",
      a: "Não, o scan de matricula da apenas as características técnicas do veiculo: marca, modelo, motorização, ano, combustível, emissões. Para o histórico completo (acidentes, km, manutenção), e preciso scanear o VIN que contem 17 caracteres únicos.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="pt"
        title="Scanear uma matricula: identificação instantânea do veiculo"
        date="2026-04-13"
        author="AutoDiag EU"
        readingTime={8}
        category="Compra usado"
      >
        <p>
          Imagine: esta num parque de estacionamento em frente a um Golf
          VII que lhe interessa, o vendedor insiste numa versão TSI de
          2016 com poucos quilómetros. Tira o telemóvel, enquadra a
          matricula, carrega uma vez. Dois segundos depois, a aplicação
          responde: Volkswagen Golf VII, 1.6 TDI 110 cv, primeira
          matricula 2014. Conversa terminada. Acabou de evitar uma
          burla. E exatamente o que faz o scanner de matricula do
          AutoDiag EU, e e a funcionalidade mais útil que já
          adicionamos para os compradores de usados.
        </p>

        <h2>O OCR ao serviço do comprador desconfiado</h2>
        <p>
          O sistema assenta em dois blocos técnicos: um OCR otimizado
          para os formatos de matriculas europeias, e uma base de dados
          de matriculas que devolve as características técnicas do
          veiculo. O OCR gere os nove formatos principais da UE, mais
          Suíça e UK. Sabe distinguir o zero da letra O, o um da letra
          I, e corrige automaticamente as inversões devidas a um ângulo
          de captura. Uma vez lidos os caracteres, são enviados a API
          de referência que devolve a ficha técnica em algumas centenas
          de milissegundos.
        </p>

        <h2>O que obtém em dois segundos</h2>
        <p>
          A resposta contem: a marca, o modelo exato com o seu nível de
          acabamento se disponível, a cilindrada e a potência, o tipo
          de combustível (gasolina, gasóleo, híbrido, elétrico, GPL,
          GNV, E85), o ano da primeira matricula, e a norma Euro de
          emissões (Euro 4, 5, 6, 6d). Para um comprador, estas
          informações permitem verificar se o veiculo e compatível com
          as zonas de baixas emissões da sua cidade, se a motorização
          anunciada corresponde a realidade, e se o ano e coerente com
          a quilometragem apresentada no conta-quilómetros.
        </p>

        <h2>O teste do café</h2>
        <p>
          O meu uso preferido: antes de ir ver um veiculo, scaneio a
          matricula a partir das fotos do anuncio online. Se o vendedor
          desfocou a matricula, peço uma foto nítida. Se a resposta da
          IA não corresponde ao anuncio (energia diferente, ano
          desfasado dois anos, modelo de gama mais baixa), nem sequer
          preciso de me deslocar. Poupei uma viagem inútil, uma hora de
          negociação e provavelmente um conta-quilómetros falso. Em
          cada dez anúncios assim scaneados, em media dois apresentam
          problemas.
        </p>

        <h2>O regulamento europeu e a sua vida privada</h2>
        <p>
          Uma questão volta: e legal scanear qualquer matricula? Sim.
          Uma matricula e publica por definição. Em contrapartida,
          cruzar essa matricula com os dados pessoais do proprietário e
          proibido, e o AutoDiag EU não o faz. Recebe a ficha técnica
          do veiculo, não o nome ou a morada do proprietário. Esta
          distinção e essencial e respeita o RGPD a letra. As consultas
          não são armazenadas, não constituem perfil.
        </p>

        <h2>O caso do proprietário</h2>
        <p>
          Se scanear a matricula do seu próprio carro, a aplicação pode
          criar automaticamente um perfil de veiculo: marca, modelo,
          ano, combustível pré-preenchidos. Ganha cinco minutos de
          introdução manual. Esse perfil serve depois para personalizar
          os diagnósticos OBD2, orientar a{" "}
          <Link href="/pt/blog/preparer-ct-2026">IPO</Link> e adaptar
          os conselhos de manutenção. O scan e uma porta de entrada,
          não uma simples curiosidade.
        </p>

        <h2>Quando o scan falha</h2>
        <p>
          Três casos colocam problemas. As matriculas personalizadas ou
          com demasiados caracteres fantasia devolvem um OCR limpo mas
          nenhum dado técnico. As matriculas antigas (antes de 2009 em
          Franca, formato FNI) funcionam mas os dados são menos
          completos. As matriculas estrangeiras fora da UE (Noruega,
          Servia, Turquia) saem do perímetro. Nestes casos, a aplicação
          propõe scanear diretamente o VIN para obter a mesma
          informação, mais completa.
        </p>

        <h2>A combinação vencedora matricula + VIN + OBD2</h2>
        <p>
          Para uma verificação completa antes da compra, o protocolo
          AutoDiag EU combina três camadas. Primeira camada: o scan da
          matricula em dez segundos para verificar a coerência de
          base. Segunda camada: o{" "}
          <Link href="/pt/blog/scanner-vin-decoder-historique-complet-voiture">
            scan VIN
          </Link>{" "}
          para recuperar o histórico (acidentes, quilometragem,
          manutenção). Terceira camada: a ligação OBD2 se houver
          dongle disponível, para ler os códigos armazenados e
          pendentes. Com estas três camadas vê em quinze minutos o que
          uma inspeção tradicional leva uma hora a encontrar. E o
          poder do{" "}
          <Link href="/pt/blog/autodiag-vs-garage">
            autodiagnostico face a visita a oficina
          </Link>
          .
        </p>
      </ArticleLayoutV2>
    </>
  );
}
