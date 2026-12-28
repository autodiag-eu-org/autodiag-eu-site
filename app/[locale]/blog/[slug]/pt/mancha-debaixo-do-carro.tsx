import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticlePT2_ManchaDebaixoDoCarro() {
  const faq: FaqItem[] = [
    { q: "Com que líquido não devo conduzir de forma alguma?", a: "Com o dos travões e com o combustível. O líquido dos travões é transparente ou amarelado, tem toque oleoso e aparece muitas vezes junto a uma roda ou sob o pedal. Se cheirar a combustível, não ligue o motor e mantenha a distância." },
    { q: "Há água limpa debaixo do carro. É grave?", a: "Normalmente não. Depois de usar o ar condicionado, pinga água de condensação. É limpa, não cheira e ao toque é água, não óleo." },
    { q: "É só uma gota de óleo por dia. O que faço?", a: "Verifique o nível todas as semanas e marque oficina. Se a mancha crescer ou acender uma luz, não espere mais." },
    { q: "A mancha desapareceu. Está resolvido?", a: "Não necessariamente. O depósito pode estar vazio. Veja sempre também o nível." },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="pt"
        title={"Mancha debaixo do carro: o que pinga e posso continuar a conduzir?"}
        date="2026-12-29"
        author="AutoDiag EU"
        readingTime={3}
        category={"Verificação visual"}
      >
        <p>{"Uma mancha na garagem responde a três perguntas: o que pinga, onde e a que ritmo. Só precisa de um cartão claro e de alguma paciência."}</p>
        <h2>{"O teste do cartão"}</h2>
        <ul>
          <li>{"Estacione em piso plano e seco e desligue o motor."}</li>
          <li>{"Ponha um cartão grande e claro sob o motor e a caixa."}</li>
          <li>{"Deixe-o toda a noite e marque o lado da frente."}</li>
          <li>{"De manhã, veja a cor, o local e o tamanho, e tire uma fotografia."}</li>
          <li>{"Repita passada uma semana e compare."}</li>
        </ul>
        <p>{"Nunca se meta debaixo de um carro apoiado só no macaco."}</p>
        <h2>{"O que pode ser?"}</h2>
        <ul>
          <li><strong>{"Castanho ou preto, gorduroso:"}</strong>{" óleo do motor, quase sempre sob o motor."}</li>
          <li><strong>{"Verde, azul, rosa, laranja ou amarelo, muito fluido, cheiro adocicado:"}</strong>{" líquido de refrigeração. É tóxico, também para os animais. Limpe-o."}</li>
          <li><strong>{"Avermelhado e oleoso:"}</strong>{" muitas vezes óleo da caixa ou da direção."}</li>
          <li><strong>{"Transparente ou amarelado, oleoso, junto a uma roda:"}</strong>{" líquido dos travões. Não conduza."}</li>
          <li><strong>{"Cheira a gasolina ou gasóleo:"}</strong>{" combustível. Não ligue o motor."}</li>
          <li><strong>{"Cristais brancos:"}</strong>{" AdBlue seco, num carro a gasóleo."}</li>
          <li><strong>{"Limpo como água:"}</strong>{" condensação do ar condicionado."}</li>
        </ul>
        <p>{"As cores não são normalizadas. Mais pormenores: "}<Link href="/pt/blog/cor-fluido-fuga-carro">{"o que diz a cor do líquido"}</Link>{"."}</p>
        <h2>{"Qual é a urgência?"}</h2>
        <ul>
          <li><strong>{"Deixe-o já parado:"}</strong>{" líquido dos travões, combustível ou uma poça grande do que quer que seja."}</li>
          <li><strong>{"À oficina hoje mesmo:"}</strong>{" falta visivelmente líquido de refrigeração, ou o óleo faz uma mancha nova em poucas horas."}</li>
          <li><strong>{"Nos próximos dias:"}</strong>{" gotas isoladas e o nível não desce."}</li>
          <li><strong>{"Vigiar:"}</strong>{" uma zona húmida que não pinga."}</li>
        </ul>
        <h2>{"Líquido de refrigeração: atenção, queima"}</h2>
        <p>{"Não abra o depósito com o motor quente: está sob pressão e pode escaldá-lo. Se a temperatura chegar à zona vermelha, pare e desligue o motor."}</p>
        <h2>{"O que a oficina vai querer saber"}</h2>
        <p>{"Mostre a fotografia do cartão, diga quanto tempo o carro esteve parado e quanto líquido acrescentou. Assim encontram a fuga mais depressa."}</p>
      </ArticleLayoutV2>
    </>
  );
}
