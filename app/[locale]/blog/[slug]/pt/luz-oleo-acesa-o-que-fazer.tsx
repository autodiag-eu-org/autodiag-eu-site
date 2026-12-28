import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticlePT2_LuzOleoAcesaOQueFazer() {
  const faq: FaqItem[] = [
    { q: "Luz do óleo vermelha: o que faço?", a: "Pare num local seguro e desligue o motor de imediato. O vermelho avisa que falta pressão de óleo. Cada minuto a mais pode destruir o motor. Não siga «só até casa»." },
    { q: "Luz do óleo amarela: posso continuar?", a: "O amarelo ou laranja costuma avisar de um nível baixo. Verifique no próprio dia e acrescente óleo. Depois pode continuar. Se tiver de acrescentar muitas vezes, é preciso procurar a causa." },
    { q: "O nível está bom, mas a luz vermelha continua. E agora?", a: "Deixe o motor desligado e chame o reboque. Pode ser só o sensor, mas também a bomba de óleo ou o ralo de aspiração entupido. Só uma medição da pressão o esclarece." },
    { q: "Que óleo posso pôr numa emergência?", a: "O melhor é o indicado no manual. Se não o encontrar, um óleo de motor parecido é melhor, por pouco tempo, do que óleo a menos. Diga-o à oficina na próxima mudança." },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="pt"
        title={"Luz do óleo acesa: parar ou continuar?"}
        date="2026-12-29"
        author="AutoDiag EU"
        readingTime={3}
        category={"Diagnóstico"}
      >
        <p>{"Em nenhuma outra luz a cor conta tanto. O vermelho fala de pressão e é uma emergência. O amarelo fala de nível e deixa-lhe tempo para ver a vareta."}</p>
        <h2>{"Luz vermelha: os primeiros minutos"}</h2>
        <ul>
          <li>{"Quatro piscas, parar num local seguro e desligar o motor."}</li>
          <li>{"Esperar cerca de dez minutos para o óleo descer."}</li>
          <li>{"Verificar o nível com a vareta, em piso plano."}</li>
          <li>{"Se estiver abaixo do mínimo, acrescentar até ficar entre mínimo e máximo."}</li>
          <li>{"Ligar o motor por instantes. Se a luz se apagar em poucos segundos, ir devagar à oficina mais próxima e procurar a causa."}</li>
          <li>{"Se continuar acesa, ou se já havia óleo suficiente, desligar o motor e pedir reboque."}</li>
        </ul>
        <h2>{"Porque é tão urgente"}</h2>
        <p>{"A cambota e a árvore de cames giram sobre uma película finíssima de óleo. Sem pressão, o metal roça no metal. Uma bomba avariada transforma-se depressa num motor partido."}</p>
        <h2>{"Luz amarela: nível ou manutenção"}</h2>
        <p>{"Conforme o carro, o amarelo indica nível baixo ou que está na altura de mudar o óleo. O manual diz o que significa no seu modelo. Alguns carros já não têm vareta: o nível vê-se no menu do painel."}</p>
        <h2>{"Causas habituais da luz vermelha"}</h2>
        <ul>
          <li>{"Falta de óleo por consumo ou por uma fuga"}</li>
          <li>{"Bomba de óleo avariada ou ralo de aspiração entupido"}</li>
          <li>{"Bronzes gastos, muitas vezes com batida"}</li>
          <li>{"Sensor de pressão avariado ou cabo danificado"}</li>
        </ul>
        <h2>{"Como ver bem o nível"}</h2>
        <p>{"Estacione em piso plano, desligue o motor e espere alguns minutos. Limpe a vareta, meta-a até ao fundo e retire-a. O nível deve ficar entre as duas marcas. Óleo a mais também faz mal. Uma vez por mês chega, e sempre antes de uma viagem longa."}</p>
        <h2>{"Acende ao ligar a ignição"}</h2>
        <p>{"É assim que deve ser: o carro testa as suas luzes. A vermelha deve apagar-se pouco depois do arranque. Se não se apagar, vale tudo o que está acima."}</p>
        <h2>{"O carro gasta óleo"}</h2>
        <p>{"Algum consumo é normal conforme o motor; o fabricante indica um máximo. Se aumentar de repente, pode ser uma fuga, o turbo ou os segmentos gastos. Procure primeiro "}<Link href="/pt/blog/mancha-debaixo-do-carro">{"manchas debaixo do carro"}</Link>{"."}</p>
      </ArticleLayoutV2>
    </>
  );
}
