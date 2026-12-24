import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticlePTMotorFala() {
  const faq: FaqItem[] = [
    {
      q: "Como pode uma IA ouvir o que o meu ouvido não ouve?",
      a: "Um microfone de smartphone capta frequências muito mais amplas do que o ouvido humano. O ouvido para por volta dos 20&nbsp;kHz e perde sensibilidade a partir dos 15&nbsp;kHz, enquanto um microfone de telemóvel moderno mantém-se linear até aos 22&nbsp;kHz e capta também baixas frequências subtis. O nosso modelo SVM treinado sobre 3963 gravações analisa essas bandas que o seu ouvido não processa.",
    },
    {
      q: "Qual e a taxa de acerto do Scan Sonoro da AutoDiag EU?",
      a: "O modelo SVM atinge 91.3&nbsp;% de precisão em teste, sobre 11&nbsp;classes de avarias diferentes. Esta precisão calcula-se sobre um conjunto de teste independente. Na pratica, quando a confiança mostrada ultrapassa os 80&nbsp;%, o diagnóstico e fiável.",
    },
    {
      q: "E preciso um dongle OBD2 para usar o Scan Sonoro?",
      a: "Não, funciona sem dongle. Usa apenas o microfone do telemóvel. No entanto, se tiver um dongle ELM327 ligado, o sistema funde os dados OBD2 com a analise áudio para um diagnóstico ainda mais preciso. E a camada 5 da nossa pipeline.",
    },
    {
      q: "Que tipos de avarias deteta?",
      a: "Onze classes de avarias: batida motor, tique, ruído de rolamento, fuga de ar, fuga de escape, assobio turbo, ruído de correia, ruído de injetor, falhas de ignição, motor saudável e ruído de distribuição. Cada classe cobre vários defeitos mecânicos reais.",
    },
    {
      q: "Substitui o diagnóstico OBD2 clássico?",
      a: "Não, completa-o. O OBD2 lê os códigos armazenados pela centralina, o Scan Sonoro deteta os problemas mecânicos que a centralina não vê: desgaste de rolamento, tensão de correia, folga de distribuição, estado de chumaceiras. Juntos cobrem 95&nbsp;% das avarias comuns.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="pt"
        title="O seu motor fala: como a IA traduz os seus ruídos em diagnóstico"
        date="2026-04-11"
        author="AutoDiag EU"
        readingTime={9}
        category="Scan Sonoro"
      >
        <p>
          O seu motor e falador. A cada explosão de um cilindro, a
          cada volta de cambota, a cada passagem de correia, emite
          sons. Alguns são normais &mdash; o rum-rum regular ao
          ralenti, o assobio suave do turbo ao subir de pressão.
          Outros são sinais de alerta que o seu ouvido simplesmente
          não sabe descodificar. Um batimento a 3&nbsp;kHz duas
          vezes por volta, uma ressonância a 80&nbsp;Hz ao ralenti,
          um sopro a 12&nbsp;kHz ao acelerar: tudo isso o seu
          cérebro ouve, mas classifica como &laquo;ruído de motor
          normal&raquo;. A IA não se deixa enganar.
        </p>

        <h2>O motor como instrumento musical</h2>
        <p>
          Um motor de quatro cilindros a 800&nbsp;rpm produz cerca
          de 26 explosões por segundo, ou seja uma frequência
          fundamental a volta dos 26&nbsp;Hz, com harmónicos até
          vários quilohertz. Quando tudo vai bem, estes harmónicos
          seguem um padrão previsível. Assim que um elemento se
          degrada &mdash; um rolamento que começa a marcar, uma
          correia que patina, um injetor com fuga &mdash; o espectro
          muda. Aparecem novas frequências, outras desaparecem, o
          perfil temporal modifica-se. Essa assinatura espectral e
          aquela que a nossa IA aprendeu a reconhecer.
        </p>

        <h2>3963 gravações, 11 classes, uma verdade</h2>
        <p>
          Para treinar o modelo recolhemos 3963 ficheiros áudio
          etiquetados: air leak, knock, bearing noise, belt noise,
          tick, injector noise, exhaust leak, normal engine e varias
          outras categorias. Cada gravação foi ouvida por um humano
          para confirmar a etiqueta, depois transformada em 56
          características numéricas: 40 coeficientes MFCC
          (Mel-Frequency Cepstral Coefficients) que descrevem o
          timbre, mais 5 características espectrais adicionais, mais
          algumas métricas temporais. O classificador SVM com kernel
          RBF aprende a separar estas 11 classes nesse espaço de 56
          dimensões.
        </p>

        <h2>Porque um SVM e não uma rede neuronal?</h2>
        <p>
          A pergunta volta muitas vezes: porque usar uma máquina de
          vetores suporte em vez de uma rede neuronal profunda como
          toda a gente? A resposta tem três pontos. Primeiro, o SVM
          funciona muito bem sobre datasets de tamanho médio
          (alguns milhares de exemplos) onde um CNN precisa de
          dezenas de milhares. Segundo, e muito mais rápido de
          treinar e inferir: uma predição demora 30&nbsp;milissegundos
          num servidor padrão. Por ultimo, as suas decisões são
          interpretáveis: pode-se remontar as frequências que
          dispararam a classificação.
        </p>

        <h2>A pipeline em 7 camadas</h2>
        <p>
          Uma gravação não passa diretamente para o classificador.
          Primeiro atravessa seis etapas de pré-processamento e
          fusão. Camada 1: verificação de qualidade (volume
          suficiente, sem saturação, duração correta). Camada 2:
          redução de ruído com filtro de Wiener para retirar o
          ruído de fundo. Camada 3: extração das 56 características.
          Camada 4: classificação pelo SVM. Camada 5: fusão com
          dados OBD2 se houver dongle ligado &mdash; um código
          P0300 de falhas de ignição reforça uma predição
          &laquo;misfire&raquo;. Camada 6: interpretação pela Claude
          API que traduz o resultado bruto em conselho claro.
          Camada 7: visualização com código de cores.
        </p>

        <h2>O que o motor diz realmente</h2>
        <p>
          Quando lança um scan, o sistema não faz apenas um
          snapshot. Grava vários segundos de motor, a diferentes
          regimes se possível, e extrai o padrão dominante. Um
          batimento que ocorre duas vezes por volta a 2000&nbsp;rpm
          mas desaparece a 3500&nbsp;rpm não e um defeito de
          rolamento &mdash; e provavelmente uma folga de
          distribuição. Um assobio continuo que sobe com o regime e
          um turbo. Um sopro ritmado no tempo de escape e uma fuga
          de coletor. O SVM aprende estes padrões temporais graças
          aos MFCC.
        </p>

        <h2>Ouvir para prevenir</h2>
        <p>
          O interesse principal do Scan Sonoro não e constatar uma
          avaria &mdash; uma luz ou um ruído evidente chegam. E
          detetar o desgaste ANTES de se tornar rotura. Um rolamento
          que começa a marcar vê-se desde 5&nbsp;% de desgaste
          anormal no espectro, muito antes de ouvir algo. Scaneando
          o seu motor uma vez por mês, repete a medida e vê a
          evolução. Se a confiança &laquo;bearing noise&raquo; passa
          de 15 para 60&nbsp;% em três meses, esta claro: algo
          piora. Intervém a 150&nbsp;EUR de reparação em vez de
          2000&nbsp;EUR de rotura motor.
        </p>

        <h2>Para ir mais longe</h2>
        <p>
          Se quer entender em detalhe que avarias deteta o sistema,
          leia o nosso artigo:{" "}
          <Link href="/pt/blog/11-avarias-motor-detetaveis-analise-sonora">
            11 avarias detetáveis por analise sonora
          </Link>
          . Para a parte cientifica &mdash; frequências, filtros,
          matemática &mdash; vá a{" "}
          <Link href="/pt/blog/sons-inaudiveis-ia-deteta-o-que-ouvido-nao-consegue">
            os sons que o ouvido humano perde
          </Link>
          . E se vê um código{" "}
          <Link href="/pt/codes/p0300">P0300</Link>, o Scan Sonoro
          dir-lhe-a qual cilindro fatiga realmente &mdash; informação
          que o OBD2 sozinho nem sempre da.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
