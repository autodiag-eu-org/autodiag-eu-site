import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticlePT2_AvariasMaisCarasComoEvitar() {
  const faq: FaqItem[] = [
    { q: "Qual é a avaria mais cara num carro a combustão?", a: "Normalmente, o motor partido: por exemplo, depois de a correia de distribuição se romper ou por andar sem pressão de óleo. Nos híbridos e elétricos, a bateria de alta tensão." },
    { q: "Dá para as prever?", a: "Muitas, sim. Um ruído, uma mancha debaixo do carro, mais consumo ou um código de erro aparecem muitas vezes semanas antes. Outras chegam sem aviso." },
    { q: "Vale a pena uma garantia mecânica num carro usado?", a: "Depende das letras pequenas. Veja que peças exclui, se só reembolsa uma parte quando o carro tem muitos quilómetros e que manutenção tem de comprovar." },
    { q: "Como sei se um orçamento é razoável?", a: "Peça dois ou três por escrito, com referências das peças e horas de mão de obra. Pergunte por uma peça de qualidade de primeiro equipamento ou por uma recondicionada." },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="pt"
        title={"As avarias mais caras do carro e como as evitar"}
        date="2026-12-29"
        author="AutoDiag EU"
        readingTime={3}
        category={"Custos de reparação"}
      >
        <p>{"Uma avaria raramente fica cara por causa de uma só peça. Fica cara porque uma peça pequena arrasta uma grande. Quem conhece essas cadeias sabe onde vale a pena prevenir."}</p>
        <h2>{"1. Correia ou corrente de distribuição"}</h2>
        <p>{"Se a correia se rompe, em muitos motores as válvulas batem nos pistões. A correia quase nunca avisa. Respeite o intervalo do fabricante, em quilómetros "}<strong>{"e"}</strong>{" em anos. Já a corrente costuma fazer barulho no arranque a frio: mande verificar em breve."}</p>
        <h2>{"2. Motor partido por falta de óleo"}</h2>
        <p>{"Com pouco óleo, os bronzes estragam-se depressa. Veja o nível uma vez por mês. Se acender a luz vermelha do óleo, pare de imediato: "}<Link href="/pt/blog/luz-oleo-acesa-o-que-fazer">{"o que fazer passo a passo"}</Link>{"."}</p>
        <h2>{"3. Turbo"}</h2>
        <p>{"O turbo vive de óleo limpo. Um assobio novo, fumo azul e perda de força são os sinais típicos. Antes de o trocar, é preciso saber porque falhou, por exemplo uma conduta de óleo entupida. Caso contrário, o novo também morre."}</p>
        <h2>{"4. Caixa automática ou de dupla embraiagem"}</h2>
        <p>{"Solavancos no arranque, passagens lentas ou o indicador de velocidade a piscar são avisos. Em muitas caixas, mudar o óleo conforme o fabricante prolonga a vida útil."}</p>
        <h2>{"5. Filtro de partículas"}</h2>
        <p>{"Entope com muitos trajetos curtos. Se reagir cedo, muitas vezes basta uma limpeza. É preciso reparar também a causa, como um injetor defeituoso."}</p>
        <h2>{"6. Catalisador"}</h2>
        <p>{"Quase nunca morre sozinho. Antes falhou outra coisa: falhas de ignição, mistura demasiado rica ou consumo de óleo. Mais informação: "}<Link href="/pt/blog/catalisador-entupido-sintomas">{"catalisador entupido"}</Link>{"."}</p>
        <h2>{"7. Junta da cabeça"}</h2>
        <p>{"Costuma vir depois de um sobreaquecimento. Se a temperatura entrar na zona vermelha, pare e desligue o motor. Nunca abra o depósito do líquido de refrigeração a quente."}</p>
        <h2>{"8. Bateria de alta tensão"}</h2>
        <p>{"Nos híbridos e elétricos, o fabricante costuma dar à bateria uma garantia própria e mais longa. Ao comprar usado, peça o livro de garantia e um certificado do estado da bateria."}</p>
        <h2>{"O que previne mesmo"}</h2>
        <ul>
          <li>{"Manutenção conforme o fabricante, não a olho."}</li>
          <li>{"Uma vez por mês, ver o óleo e o líquido de refrigeração e espreitar debaixo do carro."}</li>
          <li>{"Ler os códigos assim que uma luz acende, em vez de esperar."}</li>
          <li>{"Levar a sério os ruídos novos e anotar quando aparecem."}</li>
        </ul>
        <p>{"Encontra uma rotina fixa na "}<Link href="/pt/blog/verificacao-visual-carro-5-pontos">{"verificação visual em cinco pontos"}</Link>{"."}</p>
      </ArticleLayoutV2>
    </>
  );
}
