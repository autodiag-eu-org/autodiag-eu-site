import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticlePT2_PrepararInspecaoDiesel() {
  const faq: FaqItem[] = [
    { q: "O que se mede no escape de um carro a gasóleo?", a: "A opacidade, ou seja, quão escuro é o fumo. Com o motor quente, o inspetor acelera várias vezes em ponto morto e um aparelho mede o resultado. Conta o valor que o fabricante indica para o veículo; quanto mais recente o carro, mais baixo é o limite." },
    { q: "Passo na inspeção com a luz do motor acesa?", a: "Conte que não. Uma luz do motor acesa é uma deficiência grave. Repare a causa antes de ir. Apagar o código sem reparar não resolve: os testes internos do carro ficam por concluir e a luz costuma voltar." },
    { q: "Quanto tempo tenho para a reinspeção?", a: "Trinta dias, para corrigir as deficiências e voltar ao centro de inspeção." },
    { q: "Fazer autoestrada antes da inspeção ajuda?", a: "Muitas vezes sim, se o carro só faz trajetos curtos: o motor aquece a sério e o filtro de partículas consegue queimar a fuligem. Um filtro partido ou retirado não se repara a conduzir." },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="pt"
        title={"Preparar a inspeção de um carro a gasóleo: o que verificar antes"}
        date="2026-12-29"
        author="AutoDiag EU"
        readingTime={3}
        category={"Guia IPO"}
      >
        <p>{"O teste de fumos assusta muitos condutores de carros a gasóleo. Quase sempre há sinais antes: uma luz, falta de força, fumo preto ao acelerar. Se verificar duas semanas antes, ainda tem tempo de ir à oficina."}</p>
        <h2>{"Fumo preto: de onde vem"}</h2>
        <p>{"O fumo preto indica que falta ar ou que há gasóleo a mais. As causas mais comuns são um filtro de ar sujo, uma mangueira do turbo com fuga, uma válvula EGR presa ou injetores gastos. Comece pelo mais simples: o filtro de ar e as mangueiras veem-se a olho nu."}</p>
        <h2>{"Duas semanas antes: a lista"}</h2>
        <ul>
          <li>{"Leia os códigos de erro e repare a causa. Depois conduza normalmente alguns dias, para o carro repetir os testes internos."}</li>
          <li>{"Faça um trajeto longo a ritmo constante, se o carro anda sobretudo na cidade."}</li>
          <li>{"Ateste o AdBlue, se o seu carro o usa, e não ignore os avisos do painel."}</li>
          <li>{"Verifique o nível do óleo. Num carro a gasóleo, um nível que sobe pode ser gasóleo misturado com o óleo."}</li>
          <li>{"Olhe para debaixo do carro: manchas de óleo, suportes soltos, fuligem no escape."}</li>
          <li>{"Confirme luzes, pneus e escovas. São cinco minutos."}</li>
        </ul>
        <p>{"No dia da inspeção, chegue com o motor quente. Dois quilómetros a frio jogam contra si."}</p>
        <h2>{"O filtro de partículas"}</h2>
        <p>{"O filtro retém a fuligem e queima-a quando o escape atinge temperatura suficiente. Com trajetos curtos não consegue e vai enchendo. Avisa com uma luz, perda de força e mais consumo. Retirá-lo é ilegal e leva à reprovação."}</p>
        <h2>{"AdBlue: não adie"}</h2>
        <p>{"Os carros a gasóleo com catalisador SCR injetam AdBlue para reduzir os óxidos de azoto. Se algo falha, o painel costuma mostrar os quilómetros que restam. Quando chegam a zero, o motor já não volta a pegar depois de desligado. As causas habituais são o sensor de NOx, a dosagem, a bomba ou AdBlue cristalizado. Peça que leiam a avaria antes de trocar peças."}</p>
        <h2>{"Fugas no escape"}</h2>
        <p>{"Um sopro, um tiquetaque ao ritmo do motor ou marcas de fuligem numa união denunciam uma fuga. Altera a medição e pode deixar entrar gases no habitáculo. Repare-a antes da inspeção."}</p>
        <h2>{"Se o carro reprovar"}</h2>
        <p>{"A ficha de inspeção indica a deficiência exata. Esclareça primeiro a causa: um filtro cheio por vezes limpa-se, um filtro partido não. Encontra mais conselhos no guia geral para "}<Link href="/pt/blog/preparar-inspecao-2026">{"preparar a inspeção"}</Link>{" e na página do "}<Link href="/pt/codes/p0420">{"código P0420"}</Link>{"."}</p>
      </ArticleLayoutV2>
    </>
  );
}
