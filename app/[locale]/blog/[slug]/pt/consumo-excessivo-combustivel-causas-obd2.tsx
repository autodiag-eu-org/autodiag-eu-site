import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticlePTConsumoExcessivoCombustivel() {
  const faq: FaqItem[] = [
    {
      q: "A partir de que diferença e anormal um consumo?",
      a: "Acima de 15&nbsp;% de desvio face ao consumo anunciado (WLTP ou fabricante), ou acima de 20&nbsp;% da sua media habitual, e um sinal. Se o seu carro consome normalmente 6&nbsp;L/100&nbsp;km e passa a 7,5&nbsp;L sem alteração de uso, algo mudou. Variações sazonais explicam 5 a 10&nbsp;%, além disso há que procurar.",
    },
    {
      q: "Qual a causa mais frequente de consumo excessivo?",
      a: "O sensor MAF (caudalimetro de ar) sujo. Envia um valor enviesado a centralina que compensa enriquecendo a mistura. Limpeza com spray dedicado: 15&nbsp;EUR e 10 minutos. Se não bastar, substituição: 80 a 250&nbsp;EUR. Depois do MAF estão as sondas lambda cansadas e as pressões de combustível fora de gama.",
    },
    {
      q: "O estilo de condução conta mesmo?",
      a: "Enormemente. Um pé pesado pode duplicar o consumo em cidade. Acelerações francas, travagens brutas e altas velocidades na autoestrada são os três fatores principais. A 130&nbsp;km/h consome-se tipicamente 30&nbsp;% mais que a 110. Um condutor atento poupa facilmente 1 a 2 litros aos 100&nbsp;km sem mudar nada.",
    },
    {
      q: "Como diagnosticar via OBD2?",
      a: "Os valores chave: short term fuel trim (STFT) e long term fuel trim (LTFT). Normal entre -5&nbsp;% e +5&nbsp;%. Acima de +10&nbsp;% duradouramente, a centralina enriquece para compensar uma tomada de ar ou um sensor a ler baixo. Acima de +20&nbsp;% e critico. Veja também o valor MAF em g/s a diferentes rotações.",
    },
    {
      q: "Uma mudança de óleo pode reduzir o consumo?",
      a: "Moderadamente, 1 a 3&nbsp;%. Óleo demasiado velho aumenta os atritos internos. Se ultrapassou muito o intervalo, faca-a, ganhara algumas décimas. Não conte com isso para compensar uma derivação grande &mdash; se o consumo deu um salto, procure noutro lado.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="pt"
        title="Consumo excessivo de combustível: causas e diagnóstico OBD2"
        date="2026-04-15"
        author="AutoDiag EU"
        readingTime={10}
        category="Diagnostico"
      >
        <p>
          Quando o consumo sobe sem razão aparente, raramente e uma
          fatalidade. Em 80&nbsp;% dos casos, um diagnóstico OBD2 metódico
          encontra a causa em menos de uma hora. Este guia da-lhe a
          checklist exata para identificar o culpado, de causas benignas
          a avarias mais serias, com as faixas de preço de cada
          intervenção.
        </p>

        <h2>Verificar primeiro o que custa zero</h2>
        <p>
          Antes de tirar o OBD2, elimine falsos alarmes. Pressão dos
          pneus: uma sub-enchimento de 0,5&nbsp;bar aumenta o consumo 3
          a 5&nbsp;%. Filtro de ar: um filtro colmatado pode custar 0,3
          a 0,5 litros aos cem. Barras ou bagageiro de tejadilho: até
          1,5 litros mais em autoestrada. Gasolina de ma qualidade ou
          mistura com E85 não prevista: acontece mais do que se pensa.
          Inverno, frio e pneus de neve acrescentam naturalmente 0,5 a
          1 litro.
        </p>

        <h2>O scan OBD2: fuel trims antes de tudo</h2>
        <p>
          Os fuel trims são os indicadores mais falantes. STFT (short
          term) e a correção instantânea, LTFT (long term) e a media
          aprendida. Normalmente ambos entre -5&nbsp;% e +5&nbsp;%. Se
          LTFT ultrapassa +10&nbsp;% duradouramente, a centralina
          enriquece. Procure: tomada de ar não medida (tubo, coletor,
          junta de admissão), MAF a ler baixo, sonda lambda a montante
          cansada, pressão de combustível baixa. Veja o código{" "}
          <Link href="/pt/codes/p0171">P0171</Link>.
        </p>

        <h2>MAF e MAP: os sensores de medida de ar</h2>
        <p>
          O sensor MAF (caudalimetro mássico) ou MAP (pressão de
          admissão) indica a centralina a quantidade de ar que entra
          no motor. Se mente, a mistura e falsa. Um MAF sujo subestima o
          caudal, a centralina aplica menos combustível, depois ouve as
          lambdas e corrige enriquecendo. Resultado: LTFT alto, consumo
          em alta. Limpeza com spray dedicado: 15&nbsp;EUR e 10 minutos.
          Um MAF acima de 200000&nbsp;km merece troca mesmo após limpeza.
        </p>

        <h2>Sondas lambda: o rele da regulação</h2>
        <p>
          A sonda a montante pilota a regulação da mistura a cada
          segundo. Uma sonda cansada (mais de 150000&nbsp;km) reage
          devagar, a centralina regula pior, o consumo deriva. A troca
          custa 80 a 200&nbsp;EUR a peça mais mão de obra. As
          universais (NTK, Bosch) são tão eficazes como as do
          fabricante a metade do preço. Veja{" "}
          
            o custo reparação catalisador P0420
          
          .
        </p>

        <h2>Injetores cansados ou sujos</h2>
        <p>
          Em diesel, os injetores gotejam ligeiramente com a idade e
          enviam mais combustível que o previsto. Em gasolina, podem
          sujar e pulverizar pior. Em ambos os casos, o consumo sobe.
          Uma limpeza em banco (50 a 100&nbsp;EUR por injetor) devolve
          muitas vezes o aprumo aos injetores de gasolina. Para diesel,
          o teste de caudal de retorno identifica diretamente os
          injetores culpados.
        </p>

        <h2>EGR e sistemas de descontaminação</h2>
        <p>
          Uma válvula EGR bloqueada aberta dilui o ar admitido e faz
          subir o consumo. Uma EGR bloqueada fechada satura os NOx mas
          não toca no consumo. Um FAP colmatado aumenta a contra-pressão
          de escape e portanto o trabalho motor: consumo em alta
          notável. Um diagnóstico OBD2 lê as posições EGR e as derivas,
          mas só um teste de estrada confirma.
        </p>

        <h2>Pneus, travões e trem rodante</h2>
        <p>
          Uma pinça agarrada que deixa o calco roçar o disco cria
          resistência permanente &mdash; calor excessivo de um lado,
          desgaste desigual, consumo em alta. Um rolamento muito cansado
          também produz resistência ao rolamento. Pneus de neve deixados
          no verão sobem o consumo em 0,5 litros. Veja{" "}
          
          detetar um ruído de rolamento
          
          .
        </p>

        <h2>Estilo de condução: o fator numero um</h2>
        <p>
          Antes de procurar uma avaria, interrogue os seus hábitos.
          Mudou de trajeto? De condições? Faz mais trajetos curtos? A
          eco-condução poupa facilmente 15&nbsp;% no mesmo veiculo.
          Antecipar, levantar o pé a tempo, andar a 110 em vez de 130,
          desligar o motor em paragem prolongada, tudo isso acumulado
          faz uma diferença real.
        </p>

        <h2>Quando recorrer a um profissional</h2>
        <p>
          Se após verificação destes pontos o consumo continuar
          anormal, uma passagem por um mecânico com ferramenta avançada
          permite ler modos de fabricante e aceder a parâmetros que o
          OBD2 padrão não expõe. Conte 50 a 100&nbsp;EUR por um
          diagnóstico motor sério, rentável na fatura de combustível
          poupada nos meses seguintes.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
