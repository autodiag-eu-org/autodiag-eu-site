import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticlePT2_DesgastePastilhasDiscosTravao() {
  const faq: FaqItem[] = [
    { q: "Com que espessura se trocam as pastilhas?", a: "Manda o valor do fabricante. Muitas oficinas recomendam a troca quando restam cerca de três milímetros de material, sem contar a placa metálica. Não espere que o metal roce no metal." },
    { q: "Os travões chiam. É perigoso?", a: "Nem sempre. De manhã ou depois da chuva é muitas vezes só ferrugem superficial. Se continuar, as pastilhas podem estar gastas. Se raspar ou ranger, vá direto à oficina." },
    { q: "É preciso trocar sempre os discos?", a: "Não. Depende da espessura e do estado. A espessura mínima está muitas vezes marcada no disco. Pastilhas e discos trocam-se sempre por eixo, ou seja, esquerda e direita ao mesmo tempo." },
    { q: "Porque vibra o volante ao travar?", a: "Muitas vezes o disco tem espessura irregular ou está empenado. Também pode ser um rolamento, uma rótula ou uma jante mal assente. Mande verificar." },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="pt"
        title={"Pastilhas e discos de travão: reconheça o desgaste"}
        date="2026-12-29"
        author="AutoDiag EU"
        readingTime={3}
        category={"Verificação visual"}
      >
        <p>{"Com os travões não há meias medidas. Ver através da jante não substitui uma verificação com a roda desmontada, mas avisa muitas vezes a tempo."}</p>
        <h2>{"Ver através da jante"}</h2>
        <p>{"Estacione em piso plano, puxe o travão de mão, vire o volante e ilumine entre os raios. Vê a pinça, o disco e, no meio, a pastilha sobre a placa metálica. Conte só a pastilha, não a placa."}</p>
        <p>{"Quase sempre vê apenas a pastilha "}<strong>{"exterior"}</strong>{". A interior pode estar mais gasta. Por isso, a medição segura faz-se na oficina, por exemplo quando se trocam as rodas. Não toque nos discos depois de conduzir: queimam."}</p>
        <h2>{"O que diz o disco"}</h2>
        <ul>
          <li><strong>{"Ferrugem ligeira depois da chuva:"}</strong>{" normal, desaparece com algumas travagens."}</li>
          <li><strong>{"Sulcos fundos:"}</strong>{" a pastilha durou tempo a mais."}</li>
          <li><strong>{"Rebordo marcado na ponta:"}</strong>{" o disco está gasto, é preciso medi-lo."}</li>
          <li><strong>{"Manchas azuis:"}</strong>{" calor a mais, por exemplo por uma pinça presa."}</li>
          <li><strong>{"Fissuras:"}</strong>{" trocar de imediato."}</li>
        </ul>
        <h2>{"Avisos ao conduzir"}</h2>
        <ul>
          <li>{"O pedal está mole ou vai muito ao fundo: "}<strong>{"pare e não continue"}</strong>{"."}</li>
          <li>{"Luz vermelha dos travões: pare. Se o travão de mão estiver solto, pode faltar líquido."}</li>
          <li>{"O carro foge para um lado ao travar."}</li>
          <li>{"Ruído de metal a roçar."}</li>
          <li>{"Uma roda está muito mais quente do que as outras ou cheira a queimado: o travão está preso."}</li>
        </ul>
        <h2>{"Porque um lado se gasta antes"}</h2>
        <p>{"A pinça ou as suas guias prendem, ou um tubo flexível está obstruído por dentro. Nesse caso, pastilhas novas duram pouco."}</p>
        <h2>{"Não se esqueça do líquido dos travões"}</h2>
        <p>{"Com o tempo absorve água e ferve mais cedo. O fabricante indica um intervalo de troca, muitas vezes de dois em dois anos. Se o nível baixar, as pastilhas estão gastas ou há uma fuga. Com uma "}<Link href="/pt/blog/cor-fluido-fuga-carro">{"mancha junto à roda"}</Link>{", não conduza."}</p>
        <h2>{"Depois da troca"}</h2>
        <p>{"Antes de arrancar, carregue várias vezes no pedal até ficar firme. Trave com suavidade nos primeiros quilómetros, para as pastilhas e os discos se adaptarem. Os travões são trabalho para mãos experientes."}</p>
        <h2>{"Elétricos e híbridos"}</h2>
        <p>{"Travam muitas vezes com o motor. As pastilhas duram mais, mas os discos enferrujam antes. Algumas travagens firmes numa estrada livre mantêm-nos limpos."}</p>
      </ArticleLayoutV2>
    </>
  );
}
