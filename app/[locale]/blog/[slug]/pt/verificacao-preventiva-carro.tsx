import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticlePT2_VerificacaoPreventivaCarro() {
  const faq: FaqItem[] = [
    { q: "Vale a pena verificar todos os meses?", a: "Sim, porque são poucos minutos. Muitos estragos avançam ao longo de semanas. Quem olha com regularidade nota a mudança." },
    { q: "Se houver várias coisas pendentes, o que reparo primeiro?", a: "Primeiro o que afeta a segurança: travões, direção, pneus, luzes. Depois o que pode estragar outras peças: perda de óleo, sobreaquecimento, falhas de ignição. O conforto e a estética ficam para o fim." },
    { q: "Posso vigiar algo em vez de reparar já?", a: "Um ligeiro suor de óleo ou um ruído leve sem ligação à segurança: sim, se o vigiar mesmo e tomar nota. Líquido dos travões, cheiro a combustível ou uma luz vermelha: não." },
    { q: "Basta ler os códigos?", a: "Não. Um pneu gasto, uma borracha rachada ou um amortecedor com fuga não criam nenhum código. Ler e olhar completam-se." },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="pt"
        title={"Verificar o carro a tempo: detete o pequeno antes de ficar caro"}
        date="2026-12-29"
        author="AutoDiag EU"
        readingTime={3}
        category={"Prevenção"}
      >
        <p>{"As faturas grandes começam muitas vezes pequenas. Falha uma peça barata, ninguém dá por isso e ela arrasta uma cara. Prevenir é cortar essa cadeia a tempo."}</p>
        <h2>{"Cinco cadeias típicas"}</h2>
        <ul>
          <li><strong>{"Sonda lambda e catalisador:"}</strong>{" uma regulação avariada faz o motor trabalhar mal. Se durar muito, sofre o catalisador."}</li>
          <li><strong>{"Vela e catalisador:"}</strong>{" as falhas de ignição mandam combustível por queimar para o escape."}</li>
          <li><strong>{"Amortecedor e pneu:"}</strong>{" um amortecedor cansado deixa a roda saltar e o piso gasta-se às ondas."}</li>
          <li><strong>{"Pastilhas e discos:"}</strong>{" quando a pastilha chega ao metal, estraga o disco."}</li>
          <li><strong>{"Fuga pequena e motor:"}</strong>{" sem líquido de refrigeração ou sem óleo, o motor aquece demais ou gripa."}</li>
        </ul>
        <h2>{"A rotina: dez minutos por mês"}</h2>
        <ul>
          <li>{"Veja o óleo e o líquido de refrigeração com o motor frio."}</li>
          <li>{"Olhe para debaixo do carro: há manchas novas?"}</li>
          <li>{"Verifique a pressão e o piso das quatro rodas."}</li>
          <li>{"Ligue todas as luzes uma vez."}</li>
          <li>{"Leia os códigos e compare com a última vez."}</li>
          <li>{"Esteja atento a ruídos novos no arranque a frio."}</li>
        </ul>
        <p>{"Encontra mais pormenores na "}<Link href="/pt/blog/verificacao-visual-carro-5-pontos">{"verificação visual em cinco pontos"}</Link>{"."}</p>
        <h2>{"Tome nota"}</h2>
        <p>{"Data, quilómetros, o que notou e o que foi feito. Basta um caderno. Ajuda muito a procurar uma avaria e dá confiança quando vende o carro."}</p>
        <h2>{"O plano de manutenção manda"}</h2>
        <p>{"Há peças que não avisam, como a correia de distribuição. Aí só conta o intervalo do fabricante, em quilómetros e em anos. O líquido dos travões também envelhece com o tempo."}</p>
        <h2>{"O que faz a app"}</h2>
        <p>{"O AutoDiag EU está em beta fechada. A app lê os códigos e as medições do motor com um adaptador OBD2 e explica-os. Pneus, fugas e ruídos é consigo."}</p>
      </ArticleLayoutV2>
    </>
  );
}
