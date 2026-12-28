import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticlePT2_ConsumoAltoCombustivelCausas() {
  const faq: FaqItem[] = [
    { q: "Quando é que o consumo é mesmo alto?", a: "Compare com a sua própria média, não com o folheto. Se subir claramente durante vários depósitos, com os mesmos trajetos e o mesmo tempo, vale a pena procurar." },
    { q: "Porque gasta mais no inverno?", a: "O motor demora mais a aquecer, o ar é mais denso, e o aquecimento, as luzes e os pneus de inverno consomem energia. Nos trajetos curtos nota-se muito." },
    { q: "Que valores OBD2 ajudam?", a: "A temperatura do líquido de refrigeração, a correção da mistura e a medição do ar de admissão. Com o motor quente, a correção costuma estar perto de zero. Se ficar acima de cerca de mais ou menos dez por cento, a centralina está a compensar alguma coisa." },
    { q: "Mudar o óleo adianta?", a: "Pouco. O óleo certo ajuda, mas não explica um aumento repentino." },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="pt"
        title={"O carro gasta muito: encontre a causa passo a passo"}
        date="2026-12-29"
        author="AutoDiag EU"
        readingTime={3}
        category={"Diagnóstico"}
      >
        <p>{"Por trás de um consumo alto está muitas vezes algo simples. Vá do barato para o caro. Assim não troca peças às cegas."}</p>
        <h2>{"Passo 1: medir bem"}</h2>
        <p>{"Ateste, anote os quilómetros, conduza normalmente e volte a atestar. Litros a dividir pelos quilómetros, vezes 100: é esse o seu consumo. Faça-o três vezes. O computador de bordo costuma desviar-se um pouco."}</p>
        <h2>{"Passo 2: o que não custa nada"}</h2>
        <ul>
          <li>{"Verifique a pressão dos pneus a frio. Com pouca pressão, o carro rola pior."}</li>
          <li>{"Retire as barras ou a mala de tejadilho se forem vazias."}</li>
          <li>{"Tire o peso de que não precisa."}</li>
          <li>{"Faz mais trajetos curtos, obras ou filas do que antes? Isso também explica muito."}</li>
          <li>{"Velocidade: a 130 km/h gasta-se bastante mais do que a 110."}</li>
        </ul>
        <h2>{"Passo 3: um travão preso"}</h2>
        <p>{"Se, depois de um trajeto sem travagens fortes, uma roda estiver muito mais quente do que as outras, pode haver um travão preso. Aproxime só a mão e não toque no disco. Um travão preso precisa de oficina de imediato."}</p>
        <h2>{"Passo 4: o motor não aquece"}</h2>
        <p>{"Se a temperatura ficar baixa numa viagem longa, o termóstato está muitas vezes preso aberto. O motor trabalha sempre como se estivesse frio e recebe mais combustível. O código habitual é o "}<Link href="/pt/codes/p0128">{"P0128"}</Link>{"."}</p>
        <h2>{"Passo 5: ar e mistura"}</h2>
        <p>{"Um caudalímetro sujo, uma mangueira de admissão rachada ou uma pressão de combustível errada alteram a mistura. Os códigos típicos são o "}<Link href="/pt/codes/p0171">{"P0171"}</Link>{", mistura pobre, e o "}<Link href="/pt/codes/p0172">{"P0172"}</Link>{", mistura rica. Limpe o caudalímetro só com o spray próprio e não lhe toque."}</p>
        <h2>{"Passo 6: sonda lambda e ignição"}</h2>
        <p>{"Uma sonda lambda lenta regula pior. Velas gastas ou bobinas avariadas provocam falhas de ignição: o combustível não arde no motor e castiga o catalisador. Se a luz do motor piscar, conduza com suavidade e vá direto à oficina."}</p>
        <h2>{"Passo 7: gasóleo"}</h2>
        <p>{"Um filtro de partículas cheio aumenta a contrapressão, e as regenerações frequentes gastam gasóleo. Também podem ser injetores com fuga. A oficina confirma-o medindo o retorno."}</p>
        <h2>{"Aviso de segurança"}</h2>
        <p>{"Se cheirar a combustível ou vir uma mancha fresca debaixo do carro, não ligue o motor. Nesse caso o carro não gasta mais: perde. Peça reboque."}</p>
      </ArticleLayoutV2>
    </>
  );
}
