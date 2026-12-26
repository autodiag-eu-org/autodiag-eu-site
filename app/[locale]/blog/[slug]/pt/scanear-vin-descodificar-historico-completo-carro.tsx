import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticlePTScanearVIN() {
  const faq: FaqItem[] = [
    {
      q: "O que é um VIN e onde encontrá-lo?",
      a: "O VIN (Vehicle Identification Number) é um número único de 17 caracteres gravado em cada veículo desde 1981. Encontra-se gravado na parte inferior do para-brisas lado condutor, no aro da porta do condutor, sob o capot numa placa do fabricante e no livrete. A Visão IA lê diretamente os 17 caracteres fotografando a placa ou a gravação.",
    },
    {
      q: "O que contém exatamente o VIN?",
      a: "O VIN decompõe-se em três secções: WMI (3 caracteres, identifica o fabricante e o país), VDS (6 caracteres, descreve o modelo, carroçaria e motorização), VIS (8 caracteres, inclui ano modelo, fábrica de montagem e número de série). Cada carácter tem significado preciso e não pode ser inventado.",
    },
    {
      q: "Um scan VIN dá o histórico completo do veículo?",
      a: "Dá acesso ao histórico agregado pelas bases europeias: declarações de acidentes, quilometragens sucessivas na IPO, manutenções declaradas em concessionários, chamadas de recolha. A profundidade depende do país de origem e da cooperação dos serviços oficiais. É incomparável com um simples scan de matrícula.",
    },
    {
      q: "Porque o VIN é mais fiável do que a matrícula para comprar?",
      a: "Porque a matrícula pode ser substituída, trocada, falsificada. O VIN esta gravado no metal, acompanha o veículo toda a vida. Um veículo cujo VIN não coincide com o livrete é provavelmente roubado ou manipulado. É o número de segurança do carro.",
    },
    {
      q: "Há riscos de privacidade ao scanear um VIN?",
      a: "Para o seu próprio veículo, nenhum. Para um veículo que quer comprar, está no seu direito de consultar o historial &mdash; o vendedor é inclusivamente obrigado a comunicar certas informações na Europa. A AutoDiag&nbsp;EU não armazena os VIN scaneados num perfil ligado a sua identidade.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="pt"
        title="Scanear o VIN: descodificar o histórico completo de um carro"
        date="2026-04-13"
        author="AutoDiag EU"
        readingTime={9}
        category="Compra de usado"
      >
        <p>
          Dezassete caracteres. É tudo o que é preciso para conhecer
          toda a história de um carro. O VIN (Vehicle Identification
          Number) é o verdadeiro ADN do veículo: codifica fabricante,
          fábrica, ano modelo, tipo de motor, carroçaria, e cada
          exemplar recebe um número de série único. Scanear esse VIN
          com o seu telemóvel e abrir um dossier completo em dois
          segundos &mdash; e evitar, em caso de compra de usado,
          milhares de euros de ma surpresa.
        </p>

        <h2>A anatomia dos 17 caracteres</h2>
        <p>
          O VIN é padronizado mundialmente desde 1981. Os três
          primeiros caracteres formam o WMI (World Manufacturer
          Identifier): designam país e fabricante. WDB para
          Mercedes-Benz na Alemanha, VF1 para Renault em França, WVW
          para Volkswagen na Alemanha. Os seis seguintes formam o VDS
          (Vehicle Descriptor Section): codificam modelo, carroçaria,
          motorização e por vezes o sistema de retenção. Os oito
          últimos formam o VIS (Vehicle Identifier Section): o décimo
          carácter é o ano modelo (A&nbsp;= 2010, B&nbsp;= 2011,
          etc., saltando I, O, Q, U, Z), o décimo primeiro é a
          fábrica de montagem, os seis últimos o número de série
          único.
        </p>

        <h2>O que capta o OCR Visão IA</h2>
        <p>
          O VIN esta gravado ou colocado em vários pontos do carro. O
          mais acessível é a parte inferior do para-brisas lado
          condutor, visível do exterior através do vidro. A gravação
          é pequena, refletora, por vezes tapada por sujidade. A
          Visão IA gere essas condições: iguala a exposição, elimina
          reflexos e lê os 17 caracteres com tolerância as confusões
          clássicas (zero contra O, um contra I). Também pode ler o
          VIN na placa do fabricante sob o capot, ou até numa foto do
          livrete.
        </p>

        <h2>A compra de usado que muda de natureza</h2>
        <p>
          Cenário típico: responde a um anúncio de um Audi A4 Avant
          2.0 TDI de 2016, 145&nbsp;000&nbsp;km anunciados. O vendedor
          tem faturas de manutenção, o carro parece limpo, tudo
          parece bem. Scaneia o VIN com o telemóvel. A resposta chega
          em três segundos: o ano modelo é 2016, mas a quilometragem
          média registada na última IPO (há 14&nbsp;meses) era
          168&nbsp;000&nbsp;km. Conclusão: o conta-quilómetros foi
          rebobinado em 23&nbsp;000&nbsp;km. Você sai. Esta fraude é
          a mais comum do mercado de usados e a Visão IA deteta-a em
          três segundos.
        </p>

        <h2>Os recalls esquecidos</h2>
        <p>
          Cada fabricante emite regularmente campanhas de recolha por
          defeitos identificados após a comercialização. Airbag
          Takata, válvula EGR, bomba de alta pressão, módulo ABS,
          injetores &mdash; a lista é longa. O proprietário deveria
          receber uma carta, mas com mudanças de morada, vendas
          sucessivas e cartas perdidas, muitos veículos circulam com
          defeitos por corrigir. O scan VIN consulta as bases do
          fabricante e mostra a lista de recalls aplicáveis a esse
          veículo preciso, com o seu estado. Se um estiver aberto,
          pode exigir o tratamento gratuito num concessionário antes
          da compra.
        </p>

        <h2>O pedido de peças sem erro</h2>
        <p>
          Outro uso, menos espetacular mas muito prático: o pedido de
          peças. Quando pede uma pastilha de travão para um SEAT
          Leon, há frequentemente três ou quatro referências
          distintas conforme o tipo de travões (diâmetro de disco),
          nível de acabamento, ano de produção exato. O VIN transmite
          essa info precisa ao vendedor que encontra a boa referência
          a primeira. Acabaram-se as idas e voltas ao fornecedor, os
          erros a 30&nbsp;EUR de custos de devolução. Para a
          manutenção regular, leia também o artigo sobre o{" "}
          
          diagnóstico preventivo
          
          .
        </p>

        <h2>O seguro e os orçamentos</h2>
        <p>
          Quando pede um orçamento de seguro, as companhias por
          vezes pedem apenas a matrícula, por vezes o VIN completo.
          Os orçamentos baseados em VIN são mais precisos porque têm
          em conta o modelo exato, o nível de equipamento e as
          eventuais modificações declaradas. Um scan VIN antes de
          meter a concorrência a jogar pode variar o orçamento entre
          10 e 25&nbsp;% num sentido ou noutro. Para um orçamento
          anual típico de 600 a 1200&nbsp;EUR, são 60 a 300&nbsp;EUR
          anuais potencialmente poupados.
        </p>

        <h2>Os limites e a privacidade</h2>
        <p>
          O scan VIN não dá tudo. Os acidentes não declarados não
          aparecem nas bases. As intervenções em oficinas
          independentes nem sempre são registadas. A profundidade do
          histórico depende do país: Espanha, França, Alemanha e
          Bélgica têm bases de inspeção sólidas, outros países são
          mais incompletos. Quanto a privacidade, a AutoDiag&nbsp;EU
          não associa o VIN scaneado a sua conta pessoal, e as
          consultas são purgadas ao fim de sete dias. Consulta,
          decide, esquece. Para complementar com uma verificação
          eletrónica, passe por um scan OBD2 que revela os códigos
          em memória como o{" "}
          <Link href="/pt/codes/p0011">P0011</Link> frequentemente
          ligado a uma manutenção descuidada da distribuição.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
