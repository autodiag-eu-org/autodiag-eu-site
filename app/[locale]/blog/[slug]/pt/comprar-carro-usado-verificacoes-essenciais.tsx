import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticlePTComprarUsadoVerifs() {
  const faq: FaqItem[] = [
    {
      q: "Qual a verificação mais importante antes de comprar?",
      a: "O scan OBD2 completo, seguido imediatamente de um Scan Sonoro do motor. O primeiro revela códigos ocultos e valores de envelhecimento (lambda, catalisador, fuel trims). O segundo deteta desgastes mecânicos que o vendedor não pode ocultar nem apagando códigos. Juntos, dão uma foto fiável da saúde real do veículo em menos de dez minutos.",
    },
    {
      q: "Pode-se apagar uma luz mesmo antes da venda?",
      a: "Sim, e muitos vendedores pouco escrupulosos fazem-no. Mas alguns códigos regressam após poucos quilómetros, e sobretudo os valores de readiness (monitores OBD2) ficam todos a zero. Um vendedor honesto não apaga os códigos mesmo antes da visita: os monitores estão prontos, o que significa que a centralina teve tempo de reinicializar após as reparações.",
    },
    {
      q: "Como detetar um conta-quilómetros manipulado?",
      a: "Cruze três fontes: o livro de manutenção com datas e quilometragens, o histórico IPO ou equivalente, e a quilometragem real medida pelo scanner OBD2 em certas centralinas (ABS, caixa). Uma diferença superior a 5000&nbsp;km entre fontes é um sinal claro. As maiores manipulações ultrapassam os 50000&nbsp;km.",
    },
    {
      q: "Devo pagar uma pré-compra num mecânico?",
      a: "Para um carro acima dos 10000&nbsp;EUR, sim, conte 100 a 200&nbsp;EUR. Abaixo disso, um scan completo com a app mais um teste de estrada cobre 85&nbsp;% dos casos. Se tiver uma dúvida específica (embraiagem, caixa), passar por uma oficina especialista da marca continua a ser tranquilizador.",
    },
    {
      q: "Que documentos exigir imperativamente?",
      a: "Documento único automóvel original, inspeção IPO de menos de 6 meses, livro de manutenção, faturas das grandes intervenções (distribuição, embraiagem, turbo). Para um carro importado, verifique que o certificado de conformidade europeu está presente. Recuse qualquer compra sem estes documentos básicos.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="pt"
        title="Comprar carro usado: as verificações essenciais em 2026"
        date="2026-04-15"
        author="AutoDiag EU"
        readingTime={11}
        category="Compra de usado"
      >
        <p>
          O mercado de usados é uma armadilha. Os anúncios brilham, os
          vendedores são amáveis, as fotos favorecem, e no entanto um
          comprador em cada três lamenta a compra em seis meses segundo
          estudos europeus. A boa notícia: 80&nbsp;% dos maus negócios
          poderiam ter sido evitados com uma inspeção metódica de trinta
          minutos. Aqui a checklist completa que um comprador informado
          deve seguir em 2026.
        </p>

        <h2>Antes mesmo de se deslocar</h2>
        <p>
          Leia a matrícula ou o VIN por OCR a partir do anúncio para
          verificar a conformidade básica: marca, modelo, ano,
          combustível, motorização. Um vendedor que se engana no próprio
          carro é um sinal. Consulte os históricos disponíveis para
          verificar quilometragem, sinistros declarados e recalls do
          fabricante.
        </p>

        <h2>Inspeção visual da carroçaria</h2>
        <p>
          Comece por dar uma volta ao carro em plena luz do dia. Procure
          diferenças de tom entre painéis (sinal de repintura), restos de
          massa sob plásticos de guarda-lamas, desalinhamentos de capot
          ou portas. Meca a espessura de tinta com medidor (15 a
          30&nbsp;EUR) &mdash; espessura acima de 250 mícrons denuncia
          reparação importante. Verifique as porcas de suspensão no cavado
          da roda: se marcadas, o carro sofreu impacto.
        </p>

        <h2>Sob o carro: as fugas que falam</h2>
        <p>
          Olhe para o chão onde o carro está estacionado. Uma mancha
          fresca castanha sinaliza fuga de óleo. Verde, rosa ou laranja:
          é líquido de refrigeração. Vermelha: ATF de caixa automática.
          Transparente: líquido de travões ou condensado de ar
          condicionado (benigno). As cores falam.
        </p>

        <h2>Os pneus: uma história em quatro capítulos</h2>
        <p>
          Os pneus contam a geometria e o desgaste. Desgaste central:
          sobrepressão crónica. Desgaste nos ombros: subpressão ou
          amortecedor morto. Desgaste em diagonal (cupping): suspensão ou
          paralelismo. Desgaste uniforme abaixo de 3&nbsp;mm: pneus a
          trocar, fator de negociação. Verifique também as datas de
          fabrico (DOT): pneus com mais de 6 anos endurecem e perdem
          aderência mesmo com piso.
        </p>

        <h2>Scan OBD2: a sinceridade da centralina</h2>
        <p>
          Ligue o dongle ELM327 e lance um scan completo. Três coisas a
          verificar. Um: os códigos ativos e pendentes. Dois: os
          monitores OBD2 (readiness) &mdash; devem estar maioritariamente
          em ready, sinal que o carro já rodou normalmente tempo
          suficiente para a centralina testar todos os sistemas. Três: as
          quilometragens lidas por certas centralinas (ABS, caixa) para
          cruzar com o conta-quilómetros. Um código{" "}
          <Link href="/pt/codes/p0300">P0300</Link> pendente e aviso
          sério.
        </p>

        <h2>Scan Sonoro: mais uma pista</h2>
        <p>
          Mesmo que o vendedor tenha apagado os códigos de erro, o desgaste mecânico ouve-se muitas vezes. Grave 30 segundos ao ralenti com motor quente e outros 30 a 2500&nbsp;rpm. O Scan Sonoro (função em beta) pode assinalar um ruído anómalo: é uma pista a confirmar por um mecânico, não um veredicto.
        </p>

        <h2>Teste de estrada metódico</h2>
        <p>
          Mínimo 20 minutos em condições variadas: urbano, arranque
          parado, autoestrada, travagem firme, curva apertada. Oiça
          ruídos suspeitos, verifique que as mudanças entram sem solavancos,
          que a travagem é franca e direita, que a direção não puxa, que
          o ar condicionado arrefece rápido. Pare o motor quente,
          arranque: um motor de arranque que força ou fumo ao arrancar
          são alertas maiores.
        </p>

        <h2>Verificar os documentos</h2>
        <p>
          Documento único em nome do vendedor, IPO com menos de 6 meses,
          livro de manutenção coerente com a quilometragem, faturas de
          intervenções importantes. Para carros com mais de 5 anos, a
          fatura de distribuição é capital. Veja também{" "}
          <Link href="/pt/codes/p0420">o código P0420</Link>, motivo
          frequente de negociação.
        </p>

        <h2>Negociar em bases factuais</h2>
        <p>
          Se a inspeção revela defeitos, negoceie com números: orçamento
          de reparação, custo de reposição, depreciação do veículo. Um
          vendedor sério aceita uma negociação documentada. Um vendedor
          que se agita por um orçamento de 400&nbsp;EUR provavelmente
          também está surpreendido pelo que encontrou. Saia se for
          preciso &mdash; há sempre outro anúncio.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
