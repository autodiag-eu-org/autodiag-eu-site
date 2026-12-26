import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticlePTSonsInaudiveis() {
  const faq: FaqItem[] = [
    {
      q: "O meu telemóvel consegue mesmo captar ultra-sons?",
      a: "Sim, em parte. A maioria dos smartphones modernos usa microfones MEMS com resposta linear até 20-22&nbsp;kHz, e uma resposta reduzida mas explorable até 24&nbsp;kHz. Além disso, a resposta cai. Para o diagnóstico motor, este intervalo e largamente suficiente: a quase totalidade das assinaturas de avaria situa-se entre 50&nbsp;Hz e 16&nbsp;kHz.",
    },
    {
      q: "O ouvido humano ouve mesmo até 20&nbsp;kHz?",
      a: "Em teoria sim, na juventude. Na prática, o limite cai cerca de 1&nbsp;kHz por década a partir dos 20 anos. Aos 50, muitas pessoas já não ultrapassam os 13&nbsp;kHz. Pior, a sensibilidade cai muito antes do limiar: uma frequência a 10&nbsp;kHz já é 20&nbsp;dB menos audível que uma a 1&nbsp;kHz.",
    },
    {
      q: "Porque falar de infra-sons para um motor?",
      a: "As grandes massas em rotação &mdash; cambota, volante motor, embraiagem &mdash; produzem vibrações de muito baixa frequência, por vezes abaixo de 20&nbsp;Hz. Esses infra-sons são impossíveis de ouvir mas um microfone capta-os. Um desequilíbrio de cambota pode aparecer a 12-15&nbsp;Hz, uma zona totalmente surda para o ouvido.",
    },
    {
      q: "Um microfone externo é mais preciso que o do telemóvel?",
      a: "Um microfone de medida calibrado é mais fiel, sim, mas o microfone de smartphone moderno e suficiente para o diagnóstico. O que conta e que a resposta seja repetivel de uma medição para outra. A IA não precisa de precisão absoluta, precisa de coerência para comparar os seus scans ao longo do tempo.",
    },
    {
      q: "Porque é que algumas avarias soam iguais para mim?",
      a: "Porque o seu ouvido suaviza as diferenças. Não decompõe um ruído em frequências, percebe uma textura global. Dois sons muito diferentes espectralmente podem parecer-lhe idênticos. O classificador SVM, por sua vez, trabalha num espaço de 56 dimensões onde cada frequência tem o seu peso próprio.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="pt"
        title="Sons inaudiveis: o que a IA deteta e o seu ouvido não percebe"
        date="2026-04-11"
        author="AutoDiag EU"
        readingTime={9}
        category="Tecnologia"
      >
        <p>
          Tente uma experiência. Ligue o seu carro, deixe ao ralenti e
          oiça com atenção. Ouve o motor, claro, mas o que é que percebe
          realmente? Um ronronar regular. Um ligeiro sopro de escape.
          Talvez um ventilador a ligar. E tudo. No entanto, um microfone
          colocado no mesmo sítio capta muito mais: cerca de 4000 vezes
          mais informação por segundo do que aquilo que o seu cérebro
          trata conscientemente. Essa diferença e o terreno de caça da
          IA.
        </p>

        <h2>O mito dos 20&nbsp;Hz &ndash; 20&nbsp;kHz</h2>
        <p>
          Repete-se por todo o lado que o ouvido humano ouve de
          20&nbsp;Hz a 20&nbsp;kHz. Tecnicamente correto, mas enganador.
          Esse intervalo só é válido para um jovem adulto em boa saúde,
          em silêncio absoluto, com sons puros e intensos. Na vida real,
          a sensibilidade auditiva segue a curva de Fletcher-Munson:
          muito sensível à volta de 2-4&nbsp;kHz (a frequência da voz),
          cai bruscamente nos graves (10&nbsp;dB menos a 100&nbsp;Hz) e
          nos agudos (20&nbsp;dB menos a 10&nbsp;kHz). Acrescente o
          ruído ambiente do habitáculo e o seu ouvido perde metade das
          assinaturas de avaria.
        </p>

        <h2>O que capta um microfone de smartphone</h2>
        <p>
          Um microfone MEMS moderno, o integrado no seu telemóvel, tem
          resposta plana entre 50&nbsp;Hz e 18&nbsp;kHz, com extensão
          até 22&nbsp;kHz. Além disso, a resposta cai mas a informação
          continua parcialmente explorable até 24&nbsp;kHz para uma IA
          treinada. Em baixas frequências, o microfone desce até
          20&nbsp;Hz, lá onde o ouvido já só sente vibrações no peito.
          Para uma IA, este intervalo alargado significa acesso a
          assinaturas invisíveis para um humano.
        </p>

        <h2>Exemplos concretos de inaudibilidade</h2>
        <p>
          Um rolamento de turbo a começar a marcar emite um pico
          espectral a volta de 14-16&nbsp;kHz, muito fino e muito
          breve. O seu ouvido, num habitáculo com ventilador, GPS a
          falar e estrada, nunca o perceberá. O SVM, por sua vez,
          identifica-o instantaneamente. Outro caso: um pistão a começar
          a ter folga produz uma assinatura harmónica específica a
          volta de 3&nbsp;kHz com periodicidade ligada ao regime motor.
          Inaudível ao ralenti para o ouvido, mas muito claro nos 40
          coeficientes MFCC do pipeline.
        </p>

        <h2>Os infra-sons: o território oculto dos grandes defeitos</h2>
        <p>
          Abaixo de 20&nbsp;Hz deixa de perceber sons, passa a perceber
          vibrações. Um desequilíbrio de volante motor produz uma
          oscilação a cerca de 12-15&nbsp;Hz que faz tremer a alavanca
          das mudanças mas que não identifica como um
          &laquo;ruído&raquo;. O microfone regista essa componente de
          baixa frequência e o classificador isola-a nas características
          espectrais. Mesma lógica para os defeitos de alinhamento de
          transmissão ou os apoios de motor fatigados.
        </p>

        <h2>Porque 56 características?</h2>
        <p>
          O pipeline extrai 56 valores numéricos de cada gravação: 40
          coeficientes MFCC que descrevem o timbre na escala perceptual
          Mel, mais 5 características espectrais clássicas (centroide,
          largura de banda, rolloff, fluxo, contraste espectral), mais
          algumas métricas temporais como o envelope de energia ou a
          taxa de passagem por zero. Estes 56 números são a fotografia
          matemática do som, suficiente para que um SVM RBF atinja
          91,3&nbsp;% de precisão em 11 classes.
        </p>

        <h2>Porque é que o seu cérebro o engana</h2>
        <p>
          O cérebro humano faz algo que a IA não faz: ignora o que
          considera pouco importante. E prático no dia-a-dia (senão
          ouviria cada peça de roupa a roçar-lhe a pele), mas
          catastrófico para o diagnóstico. O seu cérebro habitua-se ao
          ruído do seu motor em segundos, e ao fim de um mês de
          agravamento lento já integrou o novo som como
          &laquo;normal&raquo;. A IA tem 3963 referências de treino na
          cabeça e não se habitua a nada.
        </p>

        <h2>A assinatura nunca mente</h2>
        <p>
          Um som pode parecer-lhe inocente mas conter uma assinatura
          esmagadora. E todo o interesse do scan sonoro: oferecer-lhe
          um ouvido que não se cansa, não se habitua e compara cada
          gravação com um referencial estatístico. Para ir mais longe,
          descubra{" "}
          <Link href="/pt/blog/comment-fonctionne-svm-technologie-scan-sonore">
            como o SVM trata os dados internamente
          </Link>
          , ou a lista completa das{" "}
          <Link href="/pt/blog/11-pannes-detectables-analyse-sonore-moteur">
            11 avarias detetáveis
          </Link>
          . Se vir um código{" "}
          <Link href="/pt/codes/p0325">P0325</Link>{" "}
          (circuito de sensor de detonação), um scan sonoro confirma
          frequentemente a presença de uma verdadeira batida antes de
          o sensor a ver.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
