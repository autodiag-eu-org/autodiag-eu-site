import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticlePT2_CorFluidoFugaCarro() {
  const faq: FaqItem[] = [
    { q: "Posso confiar na cor?", a: "Só como pista. As cores não são normalizadas e os líquidos usados escurecem. É mais seguro quando a cor, o cheiro, o toque e o local coincidem e há um depósito mais vazio." },
    { q: "Qual é o líquido mais perigoso?", a: "O dos travões, porque pode ficar sem travões, e o combustível, porque pode arder. Nos dois casos, deixe o carro parado." },
    { q: "O meu líquido de refrigeração está castanho. O que significa?", a: "É velho, está sujo ou entra-lhe óleo. Se vir um creme claro, a junta da cabeça pode estar a falhar. Mande verificar em breve e não vá longe." },
    { q: "Posso misturar líquidos de refrigeração diferentes?", a: "É melhor não. Alguns não são compatíveis. O que conta é a especificação do manual, não a cor." },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="pt"
        title={"Fuga no carro: o que dizem a cor, o cheiro e o local"}
        date="2026-12-29"
        author="AutoDiag EU"
        readingTime={3}
        category={"Verificação visual"}
      >
        <p>{"Cada líquido tem o seu lugar no carro. Com um pano branco, o olfato a alguma distância e uma vista de olhos ao local, depressa percebe o que falta."}</p>
        <h2>{"Óleo do motor"}</h2>
        <p>{"Novo é cor de mel; usado, castanho ou preto. É gorduroso e cheira muitas vezes um pouco a queimado. A mancha costuma estar sob o motor. Os pontos habituais são a junta da tampa das válvulas, o cárter, o filtro e o bujão."}</p>
        <p>{"Se pingar sobre o escape quente, cheira e deita fumo. Não adie: há risco de incêndio."}</p>
        <h2>{"Líquido de refrigeração"}</h2>
        <p>{"Verde, azul, amarelo, laranja, rosa ou violeta, conforme o fabricante. É muito fluido, cheira a doce e deixa muitas vezes um rebordo de cor. Os pontos típicos são o radiador, as mangueiras e a bomba de água."}</p>
        <p>{"O líquido de refrigeração é "}<strong>{"tóxico"}</strong>{". Os animais lambem-no pelo sabor doce. Limpe-o logo."}</p>
        <h2>{"Líquido dos travões"}</h2>
        <p>{"Novo é quase transparente ou amarelo-claro; velho, âmbar ou castanho. É fluido, mas de toque oleoso, e ataca a pintura. Aparece na face interior de uma roda, sob a bomba dos travões ou na zona dos pedais. "}<strong>{"Não continue a conduzir"}</strong>{", mesmo que o pedal pareça normal."}</p>
        <h2>{"Óleo da caixa e da direção"}</h2>
        <p>{"Muitos óleos de caixa automática e de direção são vermelhos, mas há-os amarelos ou verdes. Com o tempo ficam castanhos. Se o da caixa cheirar a queimado, aqueceu demais. Uma direção pesada ou que geme ao virar aponta para a direção assistida."}</p>
        <h2>{"Combustível"}</h2>
        <p>{"A gasolina evapora depressa e cheira muito. O gasóleo fica como mancha oleosa. Não ligue o motor, não fume, não acione interruptores por perto e chame a assistência."}</p>
        <h2>{"AdBlue, limpa-vidros e condensação"}</h2>
        <p>{"O AdBlue é transparente e, ao secar, deixa cristais brancos. O líquido do limpa-vidros é muitas vezes azul e cheira a detergente. A água limpa vem quase sempre do ar condicionado e não tem importância."}</p>
        <h2>{"Três perguntas para terminar"}</h2>
        <ul>
          <li>{"Que depósito tem menos do que antes?"}</li>
          <li>{"Onde está exatamente a mancha: roda, motor, centro, à frente?"}</li>
          <li>{"Aparece depois de cada trajeto ou só após muito tempo parado?"}</li>
        </ul>
        <p>{"Com estas respostas, a oficina encontra a fuga mais depressa. É assim que se faz o "}<Link href="/pt/blog/mancha-debaixo-do-carro">{"teste do cartão"}</Link>{"."}</p>
      </ArticleLayoutV2>
    </>
  );
}
