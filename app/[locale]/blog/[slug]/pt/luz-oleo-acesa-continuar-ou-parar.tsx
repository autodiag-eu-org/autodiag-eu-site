import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticlePTLuzOleoAcesa() {
  const faq: FaqItem[] = [
    {
      q: "Vermelho ou laranja? Como distinguir as duas luzes de óleo?",
      a: "VERMELHO: almotolia vermelha ou ícone com texto STOP - é um alerta de pressão de óleo. Deve parar imediatamente, desligar o motor e não voltar a arrancar antes de verificar. LARANJA: nível de óleo baixo ou aviso de mudança de óleo, conforme o carro. Verifique o nível com a vareta no próprio dia e complete se for preciso; depois pode ir à oficina.",
    },
    {
      q: "Quanto tempo posso rodar com a luz vermelha acesa?",
      a: "Zero minutos. Cada segundo de rotação sem pressão de óleo destrói os casquilhos, a cabeça do motor e os pistões. O motor pode partir em menos de 30 segundos em caso de rotura total do circuito. Desligue imediatamente, deixe arrefecer, verifique o nível e se estiver correto, chame o reboque.",
    },
    {
      q: "O que acontece se o nível estiver bom mas a luz continuar acesa?",
      a: "É uma situação grave. Significa que o circuito não pressuriza: bomba de óleo a falhar, filtro de aspiração entupido, válvula reguladora gripada ou pressão real anormal. Também pode ser o sensor defeituoso. Não corra o risco de circular para verificar - chame o reboque e diagnostique. Reparar uma bomba custa 200 a 600&nbsp;EUR, reparar um motor partido custa 10 a 30 vezes mais.",
    },
    {
      q: "Com que frequência verificar o nível de óleo?",
      a: "Uma vez por mês no mínimo, uma vez por semana se o carro consome. Motor frio, em piso plano, esperar 5 minutos após desligar para que o óleo escorra. O nível deve estar entre min e max. Uma diferença maior que 1 litro entre dois controlos mensais é anormal.",
    },
    {
      q: "Pode-se por um óleo diferente em emergência?",
      a: "Sim, melhor um óleo um pouco diferente do que nada. Respeite se puder a viscosidade (por exemplo 5W30 preferível) mas não bloqueie a situação por uma marca. Após essa reposição de emergência, faça uma mudança completa na intervenção seguinte.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="pt"
        title="Luz de óleo acesa: continuar ou parar imediatamente?"
        date="2026-04-15"
        author="AutoDiag EU"
        readingTime={9}
        category="Diagnóstico"
      >
        <p>
          A luz de óleo é a única luz onde a reação correta depende
          inteiramente da sua cor. Confundir o vermelho e o laranja pode
          custar entre 5000 e 15&nbsp;000&nbsp;EUR de reparação, ou até
          mesmo a perda total do motor. Este guia ensina a distingui-los
          em dois segundos e a reagir corretamente em cada caso.
        </p>

        <h2>Luz vermelha: paragem imediata obrigatória</h2>
        <p>
          A luz vermelha mostra um almotolia vermelha ou um ícone com a
          palavra STOP. Significa que a pressão de óleo é insuficiente
          para lubrificar corretamente o motor. Pode vir de nível muito
          baixo, bomba a falhar, filtro de aspiração entupido ou sensor
          defeituoso. Nos três primeiros casos, cada segundo conta. Os
          casquilhos da cambota e da árvore de cames funcionam sobre um
          filme de óleo de cerca de dez micrómetros. Sem esse filme, o
          metal roça o metal e as peças destroem-se em poucas dezenas
          de segundos.
        </p>

        <h2>O procedimento de emergência em 5 passos</h2>
        <p>
          Passo 1: por o pisca, encostar na berma em segurança. Passo 2:
          desligar o motor imediatamente. Passo 3: deixar arrefecer 5 a
          10 minutos. Passo 4: verificar o nível com a vareta. Passo 5:
          se o nível estiver abaixo do mínimo, adicionar óleo até ao
          máximo e rearrancar brevemente para ver se a luz se apaga. Se
          sim, circule prudentemente até a oficina. Se não, ou se o
          nível já estava correto, chame o reboque.
        </p>

        <h2>Luz laranja: verifique o nível no próprio dia</h2>
        <p>
          A luz laranja diz uma destas duas coisas, conforme o carro: o nível de óleo está baixo ou aproxima-se a mudança de óleo (muitas vezes com o texto OIL CHANGE ou SERVICE). Comece, pois, pela vareta: se o nível estiver baixo, complete antes de continuar. Se estiver bem, é um aviso de mudança de óleo e pode marcar a oficina nas semanas seguintes. A mudança de óleo custa em geral entre 60
          e 150&nbsp;EUR para um carro corrente.
        </p>

        <h2>Causas típicas da luz vermelha</h2>
        <p>
          Nível muito baixo: a consequência mais frequente, muitas vezes
          por consumo progressivo negligenciado. Bomba de óleo cansada:
          200 a 600&nbsp;EUR de substituição. Filtro de aspiração
          entupido por depósitos ou calamina. Sensor de pressão
          defeituoso: 40 a 150&nbsp;EUR, o cenário mais tranquilizador.
          Válvula reguladora gripada: 150 a 400&nbsp;EUR.
        </p>

        <h2>Consequências de rodar prolongado sem pressão</h2>
        <p>
          Após 30 segundos: início de gripagem dos casquilhos. Após 2
          minutos: ranhuras nos cilindros. Após 5 minutos: rotura de
          biela provável. Os danos são irreversíveis. O que era uma
          bomba de 400&nbsp;EUR torna-se um motor de 5000&nbsp;EUR no
          mínimo, por vezes mais.
        </p>

        <h2>O consumo de óleo, sinal prévio</h2>
        <p>
          Um carro que consome mais de meio litro aos 1000&nbsp;km está
          a dizer-lhe algo. Causas frequentes: segmentos de pistão
          gastos, retentores de válvula, turbo que perde na admissão,
          junta de cabeça nascente.
        </p>

        <h2>Prevenção ativa</h2>
        <p>
          Respeite os intervalos de mudança do fabricante. Use um óleo
          conforme as especificações (ACEA, API, aprovações do
          fabricante). Verifique o nível pelo menos uma vez por mês,
          mais em viagem longa. Guarde um bidão na mala. Ver também{" "}
          
            luz de motor acesa: o que fazer
          
          .
        </p>

        <h2>Caso particular: luz ao arrancar</h2>
        <p>
          Muitos carros acendem todas as luzes 2 segundos ao arrancar
          para testar lâmpadas. A luz de óleo vermelha apaga-se assim
          que o motor arranca. Se continuar acesa mais de 3 segundos
          após o arranque, trate-a como uma luz ativa.
        </p>

        <h2>O reflexo que salva</h2>
        <p>
          Cor vermelha = paragem imediata. Cor laranja = vareta no próprio dia, depois marcação. Se só tiver que recordar uma coisa deste
          artigo, é esta. Esta regra salvou mais motores que qualquer
          tecnologia de diagnóstico.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
