import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticlePTDieselVsGasolinaSom() {
  const faq: FaqItem[] = [
    {
      q: "O meu diesel e barulhento ao ralenti, e normal?",
      a: "Sim, até certo ponto. Os diesel produzem naturalmente um estalar característico devido a combustão por compressão, sobretudo a frio. Esse ruído e mais marcado em injeção direta common rail moderna. Torna-se anormal quando aumenta, quando toma tonalidade metálica mais aguda, ou quando persiste mesmo após aquecimento completo.",
    },
    {
      q: "A IA faz a diferença entre ruído normal de diesel e uma avaria?",
      a: "Sim, e precisamente por isso incluímos varias centenas de gravações diesel no dataset. O modelo aprende que esse estalar base e a norma para um diesel saudável e não o classifica como knock. Reage apenas aos desvios em relação a essa norma.",
    },
    {
      q: "Um motor a gasolina muito silencioso pode esconder uma avaria?",
      a: "Sim, absolutamente. Os motores a gasolina modernos são tão silenciosos que os inícios de avarias mecânicas passam abaixo do limiar de perceicao humana. Uma chumaceira que começa a marcar pode ser inaudível durante meses. O Scan Sonoro e particularmente útil em motores a gasolina por essa razão: compensa o silêncio relativo da mecânica com uma analise fina de harmónicos subtis.",
    },
    {
      q: "As frequências detetadas são diferentes conforme o carburante?",
      a: "Sim. O diesel concentra a sua energia em baixas frequências (50-400&nbsp;Hz) devido ao alto rácio de compressão e ao ruído de combustão. A gasolina estende mais para medias e altas (200&nbsp;Hz - 3&nbsp;kHz). O SVM aprende estas assinaturas distintas e classifica-as corretamente em ambos os casos graças aos 40 coeficientes MFCC que separam eficazmente os dois perfis.",
    },
    {
      q: "E os híbridos ou bicombustivel GPL?",
      a: "Os híbridos são caso particular: scaneie sempre o motor térmico em funcionamento, não em modo elétrico. A bicombustivel GPL pode modificar ligeiramente a assinatura por combustão mais limpa e lenta, mas o modelo mantém-se fiável na maioria dos casos. Recolhemos ativamente dados adicionais para essas motorizações.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="pt"
        title="Diesel vs gasolina: porque o seu diagnóstico sonoro e diferente"
        date="2026-04-11"
        author="AutoDiag EU"
        readingTime={9}
        category="Diagnostico"
      >
        <p>
          Um motor diesel e um motor a gasolina não soam igual, e
          não e simples questão de ambiente. Funcionam com
          princípios de combustão fundamentalmente diferentes, o
          que produz assinaturas acústicas nos antípodas uma da
          outra. Para um diagnóstico sonoro fiável, e essencial
          que o modelo saiba com que tipo de motor lida, e que
          aplique os critérios de analise corretos. E exatamente
          o que o SVM aprendeu durante o seu treino.
        </p>

        <h2>Dois princípios de combustão, duas assinaturas</h2>
        <p>
          Um motor a gasolina inflama a sua mistura com uma
          faísca, num espaço fechado onde o ar e o combustível já
          estão misturados. A combustão e relativamente
          progressiva, o que da um ruído liso com componente
          mecânica dominante. Um diesel, pelo contrário, injeta o
          combustível em ar muito fortemente comprimido (14:1 a
          22:1 contra 8:1 a 11:1 para a gasolina). A
          autoinflamacao do combustível produz um pico de pressão
          rápido, quase explosivo, que gera um ruído de combustão
          muito marcado. E o que da ao diesel o seu carácter
          &laquo;estalante&raquo; típico.
        </p>

        <h2>As frequências dominantes</h2>
        <p>
          Num scan de motor diesel, a energia espectral concentra-
          se entre 50 e 400&nbsp;Hz, com harmónicos marcados até
          2&nbsp;kHz. Os MFCC refletem essa concentração nas
          baixas frequências. Num motor a gasolina, a energia esta
          mais espalhada, com componentes significativas de
          200&nbsp;Hz até 3-4&nbsp;kHz. Esta diferença de
          distribuição espectral e tão marcada que um humano quase
          pode adivinhar o tipo de motor a ouvido. O SVM, ele,
          sabe-o com certeza a partir dos primeiros coeficientes
          MFCC.
        </p>

        <h2>O que o diesel esconde</h2>
        <p>
          O ruído de combustão diesel e tão presente que máscara
          muitas assinaturas de avarias. Um inicio de batida de
          biela num diesel e difícil de ouvir porque se funde no
          ruído normal do motor. E aqui que o Scan Sonoro mais
          traz: separa matematicamente a assinatura da combustão
          normal da da avaria, mesmo quando partilham
          parcialmente a mesma banda de frequência. Em diesel, os
          desvios mais significativos a vigiar são o knock acima
          do ruído de base, os injetores a ganhar folga e as
          chumaceiras de cambota.
        </p>

        <h2>O que a gasolina deixa ouvir</h2>
        <p>
          Sendo a gasolina muito mais silenciosa, os inícios de
          avarias costumam ser audíveis mais cedo para um humano
          &mdash; mas também mais confusos. Um leve assobio pode
          ser um turbo, uma fuga de admissão, uma correia de
          acessórios, ou mesmo uma fuga de coletor. A IA e
          particularmente útil nesses motores para decidir
          rapidamente entre vários candidatos. As classes mais
          úteis em gasolina são air leak, turbo whistle, belt
          noise e misfire.
        </p>

        <h2>As avarias exclusivas de um tipo de motor</h2>
        <p>
          Certas avarias são exclusivas de um tipo. O estalar de
          injetor common rail e especifico do diesel e de certos
          motores a gasolina de injeção direta recentes. A
          detonação (preignition) e quase exclusivamente gasolina.
          A falha turbo por entupimento FAP e diesel. O fenómeno
          LSPI (low-speed preignition) e especifico de certos
          motores a gasolina turbo de injeção direta. O nosso
          modelo conhece essas especificidades e adapta os
          limiares conforme o contexto declarado pelo utilizador.
        </p>

        <h2>Os códigos OBD2 que mudam de significado</h2>
        <p>
          Um mesmo código não tem sempre a mesma implicação em
          diesel e gasolina. O código{" "}
          <Link href="/pt/codes/p0300">P0300</Link> de falhas de
          ignição existe em diesel mas indica antes um problema
          de injeção ou compressão, não de velas. O código{" "}
          <Link href="/pt/codes/p0420">P0420</Link> de eficiência
          de catalisador e diferente em diesel (DPF/SCR) e
          gasolina (três vias). A camada 5 de fusão OBD2 tem em
          conta essas diferenças ao enriquecer a predição áudio.
        </p>

        <h2>Precisão comparada</h2>
        <p>
          No set de teste, a precisão media do modelo e de
          91.3&nbsp;%. Detalhada por tipo de motor, e de cerca
          de 92&nbsp;% em gasolina e 90&nbsp;% em diesel. A
          diferença e leve e explica-se pela dificuldade
          intrínseca de detetar anomalias num motor já barulhento.
          Compensamos essa dificuldade recolhendo progressivamente
          mais dados diesel com etiquetas finas. Para ir mais
          longe, consulte{" "}
          <Link href="/pt/blog/como-funciona-svm-tecnologia-scan-sonoro">
            a tecnologia por trás do Scan Sonoro
          </Link>{" "}
          e o nosso artigo sobre{" "}
          <Link href="/pt/blog/batida-motor-causas-diagnostico-ia">
            a batida motor
          </Link>
          . Um código <Link href="/pt/codes/p0128">P0128</Link>
          {" "}num diesel também pode enviesar o scan por um
          ventilador que roda anormalmente.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
