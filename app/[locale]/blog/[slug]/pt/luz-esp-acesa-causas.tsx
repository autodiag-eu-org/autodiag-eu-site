import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticlePT2_LuzEspAcesaCausas() {
  const faq: FaqItem[] = [
    { q: "Posso continuar a conduzir com a luz ESP acesa?", a: "Se só estiver acesa a do ESP, o travão normal continua a funcionar. Conduza com cuidado e vá direto à oficina, sobretudo com chuva. Se acender também a luz vermelha dos travões ou se o pedal estiver mole, pare e chame o reboque." },
    { q: "Qual é a diferença entre ABS e ESP?", a: "O ABS impede que as rodas bloqueiem ao travar. O ESP trava rodas isoladas quando o carro derrapa. Os dois usam os mesmos sensores de roda, por isso acendem muitas vezes juntos." },
    { q: "Porque pisca em andamento?", a: "Se piscar por instantes em piso escorregadio, o sistema está a atuar. É normal. Se ficar fixa, está avariado ou desligado." },
    { q: "Posso ler a avaria sozinho?", a: "Nem sempre. As avarias do ESP ficam na centralina dos travões. Os aparelhos OBD2 simples costumam ler só o motor. Antes de comprar um, confirme que lê o ABS/ESP do seu modelo." },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="pt"
        title={"Luz ESP acesa: causas e o que fazer"}
        date="2026-12-29"
        author="AutoDiag EU"
        readingTime={3}
        category={"Diagnóstico"}
      >
        <p>{"Uma luz ESP fixa significa que a ajuda contra derrapagens está desligada. O carro anda e trava, mas numa emergência falta-lhe esse apoio. Desde 2014, o ESP é obrigatório nos carros novos na UE."}</p>
        <h2>{"Primeiro: está apenas desligado?"}</h2>
        <p>{"Muitos carros têm um botão «ESP OFF». Carregue uma vez e volte a ligar o motor. Se a luz continuar, há uma avaria."}</p>
        <h2>{"Causa 1: sensor de velocidade da roda"}</h2>
        <p>{"Há um em cada roda, exposto a sujidade, água e sal. Um anel magnético enferrujado no rolamento ou um cabo danificado provocam a mesma falha. Uma boa oficina mede o sinal antes de trocar o sensor."}</p>
        <h2>{"Causa 2: sensor do ângulo do volante"}</h2>
        <p>{"Depois de trabalhos na direção ou na suspensão, ou de um alinhamento, o ponto zero pode ficar errado. Muitas vezes basta calibrá-lo com o equipamento de diagnóstico."}</p>
        <h2>{"Causa 3: interruptor do pedal do travão"}</h2>
        <p>{"Diz ao carro que está a travar. Se falhar, a informação não bate certo com o resto. Um teste simples: as luzes de travagem acendem e apagam? Peça a alguém que veja atrás do carro."}</p>
        <h2>{"Causa 4: tensão demasiado baixa"}</h2>
        <p>{"Uma bateria fraca pode acender várias luzes ao mesmo tempo depois do arranque. Se acontece sobretudo com frio, veja primeiro a "}<Link href="/pt/blog/bateria-carro-fraca-sinais">{"bateria"}</Link>{"."}</p>
        <h2>{"Causa 5: sensor de guinada ou bloco hidráulico"}</h2>
        <p>{"É menos frequente e mais caro. Antes de trocar o bloco hidráulico, é preciso verificar cabos, fichas e fusíveis. Alguns especialistas reparam estas centralinas."}</p>
        <h2>{"Luz ESP e inspeção"}</h2>
        <p>{"Uma luz de ABS ou ESP que fica acesa é uma deficiência na inspeção. Repare-a antes."}</p>
        <h2>{"O que dizer na oficina"}</h2>
        <ul>
          <li>{"Desde quando está acesa e que outras luzes há."}</li>
          <li>{"Se aparece com chuva, em curvas ou logo no arranque."}</li>
          <li>{"Se mexeram há pouco nas rodas, travões, direção ou bateria."}</li>
        </ul>
        <p>{"Estas três respostas poupam muitas vezes uma hora de procura. Sobre as outras luzes: "}<Link href="/pt/blog/luz-motor-acesa-o-que-fazer">{"luz do motor acesa"}</Link>{"."}</p>
      </ArticleLayoutV2>
    </>
  );
}
