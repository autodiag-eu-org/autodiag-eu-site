import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticlePT2_DesgastePneusCausas() {
  const faq: FaqItem[] = [
    { q: "Quanto piso deve ter um pneu?", a: "O mínimo legal é de 1,6 milímetros. Na prática convém trocá-los antes, por volta dos 3 milímetros, porque a aderência em piso molhado piora muito." },
    { q: "Porque se gasta só por dentro?", a: "Normalmente o alinhamento está errado ou uma rótula ou um casquilho tem folga. Uma medição confirma-o. As peças gastas trocam-se antes de alinhar." },
    { q: "O que significam as ondas no piso?", a: "A roda salta. Costumam ser os amortecedores gastos e, por vezes, falta de equilíbrio. Pneus novos, por si só, não resolvem." },
    { q: "Quantos anos pode ter um pneu?", a: "Para um ligeiro normal não há limite legal. Mas a borracha envelhece mesmo parada. A data está no código DOT: 2324 significa semana 23 de 2024. Em pneus velhos, procure fissuras." },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="pt"
        title={"Pneus gastos de um lado: o que indica cada desgaste"}
        date="2026-12-29"
        author="AutoDiag EU"
        readingTime={3}
        category={"Verificação visual"}
      >
        <p>{"Um pneu conta como está a suspensão. Só é preciso olhar para o piso todo, também para a face interior."}</p>
        <h2>{"Os cinco desgastes"}</h2>
        <ul>
          <li><strong>{"Mais gasto ao centro:"}</strong>{" pressão a mais."}</li>
          <li><strong>{"Mais gasto nos dois bordos:"}</strong>{" pressão a menos."}</li>
          <li><strong>{"Gasto só de um lado:"}</strong>{" convergência ou sopé errado, ou folga na suspensão."}</li>
          <li><strong>{"Ondas ou covas:"}</strong>{" amortecedores ou falta de equilíbrio."}</li>
          <li><strong>{"Dente de serra, áspero num sentido ao passar a mão:"}</strong>{" convergência, pressão ou demasiado tempo na mesma posição."}</li>
        </ul>
        <h2>{"Medir bem o piso"}</h2>
        <p>{"Um medidor de profundidade custa poucos euros. Meça nos sulcos principais, por dentro, ao centro e por fora, em vários pontos. Conta o valor mais baixo. Como referência, os pequenos ressaltos no fundo dos sulcos marcam 1,6 milímetros."}</p>
        <p>{"Para ver os da frente, vire o volante todo. Atrás ajuda o telemóvel: meta a câmara na cava da roda e filme a face interior."}</p>
        <h2>{"A pressão"}</h2>
        <p>{"Verifique-a uma vez por mês com os pneus frios. Os valores estão no pilar da porta, na tampa do depósito ou no manual, muitas vezes diferentes para meia carga e carga completa. Se uma roda perder ar repetidamente, procure um prego, a válvula ou a jante."}</p>
        <h2>{"Trocar de imediato"}</h2>
        <ul>
          <li>{"Altos no flanco: o pneu pode rebentar."}</li>
          <li>{"Fios ou arames à vista."}</li>
          <li>{"Cortes ou fissuras profundas."}</li>
          <li>{"Piso abaixo de 1,6 milímetros."}</li>
        </ul>
        <p>{"Com um alto no flanco, não vá para a autoestrada: troque a roda."}</p>
        <h2>{"Primeiro a causa, depois os pneus"}</h2>
        <p>{"Se o desgaste for de um só lado, mande ver rótulas, casquilhos e amortecedores, e alinhe depois. Caso contrário, os novos duram pouco. O mesmo se aplica depois de uma pancada forte num passeio."}</p>
        <h2>{"Pneus e inspeção"}</h2>
        <p>{"Com pouco piso ou com danos, o carro reprova. Veja-os algumas semanas antes. Tudo o resto: "}<Link href="/pt/blog/preparar-inspecao-2026">{"preparar a inspeção"}</Link>{"."}</p>
      </ArticleLayoutV2>
    </>
  );
}
