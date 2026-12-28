import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticlePT2_CatalisadorEntupidoSintomas() {
  const faq: FaqItem[] = [
    { q: "Qual é a diferença entre entupido e pouco eficaz?", a: "Um catalisador pouco eficaz já não limpa bem os gases. Costuma avisar com o código P0420 e o carro anda normalmente. Um entupido não deixa sair os gases: o motor perde força. Pode dar um código ou não." },
    { q: "Posso continuar a andar com o catalisador entupido?", a: "É melhor não. Pode aquecer muito e incendiar erva seca debaixo do carro. Vá direto à oficina ou peça reboque se já quase não tiver força." },
    { q: "Dá para limpar?", a: "Os depósitos ligeiros por vezes desaparecem quando se corrige a causa e o carro anda bastante tempo quente. Se o núcleo cerâmico estiver fundido ou partido, só resta trocar." },
    { q: "Posso substituí-lo por um tubo?", a: "Não. É ilegal e o carro reprova na inspeção." },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="pt"
        title={"Catalisador entupido: sintomas, verificação e causas"}
        date="2026-12-29"
        author="AutoDiag EU"
        readingTime={3}
        category={"Diagnóstico"}
      >
        <p>{"O catalisador quase nunca é o verdadeiro culpado. Normalmente foi outra coisa que o destruiu. Se trocar só a peça, vai pagar duas vezes."}</p>
        <h2>{"Sinais típicos"}</h2>
        <ul>
          <li>{"O motor não puxa, sobretudo a subir ou na autoestrada."}</li>
          <li>{"As rotações não passam de certo ponto."}</li>
          <li>{"Muito calor ou cheiro a queimado debaixo do piso."}</li>
          <li>{"Cheiro a ovo podre."}</li>
          <li>{"Chocalhar debaixo do carro: o núcleo cerâmico está solto."}</li>
          <li>{"O consumo sobe e o motor vai abaixo ao ralenti."}</li>
        </ul>
        <p>{"Um sinal isolado não prova nada. Um turbo preso ou um filtro de combustível sujo sentem-se de forma parecida."}</p>
        <h2>{"Como a oficina verifica"}</h2>
        <p>{"O teste seguro é medir a contrapressão dos gases antes do catalisador, por exemplo no lugar da sonda lambda, e compará-la com o valor do fabricante. Com uma câmara endoscópica vê-se muitas vezes se o núcleo está partido."}</p>
        <h2>{"O que o destrói"}</h2>
        <ul>
          <li>{"Falhas de ignição: o combustível por queimar arde dentro do catalisador. Costuma vir com o "}<Link href="/pt/codes/p0300">{"P0300"}</Link>{"."}</li>
          <li>{"Mistura demasiado rica, por exemplo por um injetor com fuga."}</li>
          <li>{"Consumo de óleo ou líquido de refrigeração no escape: envenenam o revestimento."}</li>
          <li>{"Pancadas por baixo ou um choque de frio."}</li>
        </ul>
        <p>{"É preciso corrigir estas causas "}<strong>{"antes"}</strong>{" de montar o catalisador novo."}</p>
        <h2>{"A peça certa"}</h2>
        <p>{"Confirme que está homologada para o seu motor. As muito baratas costumam ter pouco metal precioso e o código "}<Link href="/pt/codes/p0420">{"P0420"}</Link>{" volta depressa. Guarde os documentos para a inspeção. Sobre os preços: "}<Link href="/pt/blog/custo-reparacao-catalisador-p0420">{"custo de reparar o catalisador"}</Link>{"."}</p>
        <h2>{"Gasóleo: muitas vezes é o filtro de partículas"}</h2>
        <p>{"Num carro a gasóleo entope primeiro o filtro de partículas. Os sinais são parecidos, a solução não: pode limpar-se sozinho num trajeto longo ou ser regenerado na oficina. Veja "}<Link href="/pt/blog/preparar-inspecao-diesel">{"preparar a inspeção de um carro a gasóleo"}</Link>{"."}</p>
        <h2>{"Para durar"}</h2>
        <p>{"Troque as velas a tempo, nunca ignore uma luz do motor a piscar, esclareça o consumo de óleo e faça de vez em quando um trajeto com o motor bem quente."}</p>
      </ArticleLayoutV2>
    </>
  );
}
