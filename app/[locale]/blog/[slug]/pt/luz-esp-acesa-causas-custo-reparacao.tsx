import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticlePTLuzESP() {
  const faq: FaqItem[] = [
    {
      q: "Pode-se conduzir com a luz ESP acesa?",
      a: "Sim, mas sem as assistências eletrónicas de estabilidade. A travagem clássica e as assistências básicas continuam a funcionar. Reduza a velocidade, evite manobras bruscas e repare rapidamente. Em condições húmidas, com gelo ou em curva apertada, a ausência de ESP aumenta significativamente o risco de perda de controlo.",
    },
    {
      q: "Qual e a diferença entre ESP e ABS?",
      a: "O ABS impede o bloqueio das rodas ao travar. O ESP (controlo de trajetória) corrige uma perda de trajetória travando seletivamente uma ou varias rodas e reduzindo o binário do motor. ESP e ABS partilham alguns sensores (velocidade de roda), pelo que uma avaria comum pode acender ambas as luzes. O ESP usa além disso um sensor de guinada e um sensor de ângulo do volante.",
    },
    {
      q: "Quanto custa uma reparação do ESP?",
      a: "Sensor de velocidade de roda: 80 a 200 euros a peça mais mão de obra. Sensor de guinada: 250 a 450 euros. Sensor de ângulo do volante: 150 a 400 euros. Bloco hidráulico ESP completo: 600 a 1800 euros. Interruptor de luzes de travão (causa frequente negligenciada): 30 a 100 euros. Identifique com precisão a causa antes de encomendar a peça.",
    },
    {
      q: "A luz ESP pode acender sem avaria real?",
      a: "Sim, em alguns casos benignos. Uma bateria fraca pode desencadear um defeito transitório. Uma desmontagem recente de pneu pode desadaptar temporariamente um sensor de velocidade. Uma desativação manual através do botão ESP OFF acende uma luz diferente. Uma reaprendizagem do sensor de ângulo do volante após substituir uma rotula pode ser necessária.",
    },
    {
      q: "Que códigos OBD2 acompanham tipicamente uma luz ESP?",
      a: "Os códigos C0035 a C0050 para os sensores de velocidade de roda, C0196 para o sensor de ângulo do volante, C0265 para o bloco hidráulico ESP, C0710 para o sensor de guinada. Um scan OBD2 com acesso aos módulos de chassis (não só motor) e necessário para os ler &mdash; nem todos os scanners de consumo o permitem.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="pt"
        title="Luz ESP acesa: causas, diagnóstico e custo de reparação"
        date="2026-04-15"
        author="AutoDiag EU"
        readingTime={9}
        category="Diagnostico"
      >
        <p>
          A luz ESP, esse pequeno triângulo ou carro a derrapar no seu
          tablier, preocupa com razão. Sinaliza que a estabilidade
          eletrónica esta desativada, parcial ou totalmente. Ao
          contrário da luz de motor que pode ficar acesa meses sem
          drama, a luz ESP deve ser tratada rapidamente: afeta
          diretamente a segurança ativa do veiculo.
        </p>

        <h2>O que e realmente o ESP</h2>
        <p>
          ESP significa Electronic Stability Program. E um sistema que
          compara permanentemente a trajetória pretendida pelo condutor
          (ângulo do volante, aceleração do pedal) com a trajetória
          real (sensor de guinada, velocidades de roda). Em caso de
          desvio, trava seletivamente uma ou varias rodas e reduz o
          binário do motor para devolver o veiculo a trajetória. E
          obrigatório em todos os carros novos vendidos na Europa desde
          2014.
        </p>

        <h2>Causa 1: sensor de velocidade de roda</h2>
        <p>
          E a causa mais frequente, cerca de 40&nbsp;% dos casos. O
          sensor lê um alvo dentado no cubo. Suja-se com depósitos de
          travão, parte por impacto ou simplesmente envelhece. A
          substituição custa 80 a 200 euros a peça, mais 60 a 120 euros
          de mão de obra. Um código C0035 (roda dianteira esquerda) ou
          C0040 (dianteira direita) identifica a roda afetada.
        </p>

        <h2>Causa 2: sensor de ângulo do volante desadaptado</h2>
        <p>
          Após uma troca de rotula, um alinhamento mal feito ou um
          impacto, o sensor de ângulo do volante pode perder o seu
          zero. O ESP deteta a incoerência e desativa-se por segurança.
          A solução: uma reaprendizagem na oficina com uma ferramenta
          de diagnóstico, geralmente 30 a 60 euros. Se o sensor estiver
          avariado, substituição entre 150 e 400 euros.
        </p>

        <h2>Causa 3: sensor de guinada e acelerometro</h2>
        <p>
          Situado sob o banco ou na consola central, este sensor mede
          as rotações em torno do eixo vertical e as acelerações
          transversais. Quando avaria, o ESP deixa de ter referência de
          trajetória e desativa-se. Substituição 250 a 450 euros com
          codificação.
        </p>

        <h2>Causa 4: interruptor de luzes de travão avariado</h2>
        <p>
          Causa muitas vezes ignorada. O interruptor de luzes de travão
          sob o pedal informa o ESP de que está a travar. Quando envia
          um sinal incoerente (por exemplo permanentemente aceso), o
          ESP entra em defeito. Substituição rápida 30 a 100 euros, uma
          pechincha comparado com as outras causas.
        </p>

        <h2>Causa 5: bloco hidráulico ESP</h2>
        <p>
          O bloco hidráulico ESP contem as electrovalvulas que travam
          seletivamente cada roda. Quando avaria, e a reparação mais
          cara: 600 a 1800 euros a peça mais 150 a 300 euros de mão de
          obra e codificação. As reparações eletrónicas especializadas
          (cerca de 400 euros) são uma alternativa viável em alguns
          modelos.
        </p>

        <h2>Scan OBD2 e códigos de chassis</h2>
        <p>
          Ao contrário dos códigos de motor, os códigos de chassis
          começam por C. Não são acessíveis a todos os scanners de
          consumo. E preciso uma ferramenta que dialogue com o módulo
          ABS ESP no CAN bus do chassis. Uma vez identificado o código,
          a causa e quase sempre clara. Veja{" "}
          
            como ler códigos OBD2 com um telemóvel
          
          .
        </p>

        <h2>Como evitar o problema</h2>
        <p>
          Primeira regra: nunca lavar com karcher em jato direto os
          sensores de roda, pode arranca-los ou fazer subir água ao
          conetor. Segunda regra: uma manutenção seria das pastilhas e
          discos evita a sujidade dos sensores por limalha. Terceira
          regra: um controlo visual regular dos feixes sob o veiculo
          deteta roedores e atritos prematuros. Veja{" "}
          
            o checkup visual em 5 pontos
          
          .
        </p>

        <h2>E se voltar depois da reparação?</h2>
        <p>
          Uma luz ESP que regressa após a troca do sensor deve fazer
          suspeitar de um problema de cablagem (fio cortado na chicote,
          conetor oxidado) ou de um módulo ABS avariado que continua a
          emitir erros apesar do novo sensor. O diagnóstico deve então
          ser aprofundado num especialista, nomeadamente em carros
          alemães onde os códigos secundários são mais difíceis de
          interpretar. Veja também{" "}
          
            luz de óleo acesa: continuar ou parar
          
          .
        </p>
      </ArticleLayoutV2>
    </>
  );
}
