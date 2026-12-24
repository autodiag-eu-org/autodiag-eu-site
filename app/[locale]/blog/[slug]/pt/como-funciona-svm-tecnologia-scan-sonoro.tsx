import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticlePTComoFuncionaSVM() {
  const faq: FaqItem[] = [
    {
      q: "O que e um SVM em termos simples?",
      a: "Um SVM (Support Vector Machine, máquina de vetores suporte) e um algoritmo de classificação que procura traçar fronteiras ótimas entre varias categorias num espaço de grande dimensão. Imagine 3963 pontos dispersos num espaço de 56 dimensões: o SVM encontra as superfícies que melhor separam os 11 grupos de avarias. Um som novo e classificado olhando para que lado das superfícies cai.",
    },
    {
      q: "Porque 56 características exatamente?",
      a: "Porque e o numero que da o melhor compromisso precisão/velocidade para a nossa pipeline. 40 coeficientes MFCC cobrem o timbre percetual, 5 características espectrais adicionam info geral (centroide, largura de banda, rolloff, fluxo, contraste) e algumas métricas temporais completam o conjunto. Para lá disso, a precisão estagna mas o tempo de calculo aumenta.",
    },
    {
      q: "Porque kernel RBF e não linear?",
      a: "Porque as classes de avarias não são separáveis por retas no espaço de 56 dimensões. O kernel RBF (Radial Basis Function) projeta implicitamente os dados num espaço de dimensão infinita onde as fronteiras se tornam lineares. E matematicamente elegante e concretamente eficaz: a precisão passa de 78&nbsp;% com kernel linear para 91.3&nbsp;% com RBF.",
    },
    {
      q: "Qual o tamanho do modelo final?",
      a: "Cerca de 12&nbsp;MB para o ficheiro .pkl serializado. E pequeno comparado com uma rede neuronal profunda (frequentemente varias centenas de MB). Essa leveza e uma vantagem concreta: o modelo carrega-se em memória em menos de um segundo e uma predição demora cerca de 30&nbsp;ms num servidor padrão.",
    },
    {
      q: "Como se gere o equilíbrio entre as 11 classes?",
      a: "O dataset não esta perfeitamente equilibrado: certas classes tem mais exemplos que outras (air leak com 1005, normal engine com 269). Usamos uma ponderação por classe durante o treino para compensar esse desequilíbrio, o que evita que o modelo favoreça as classes maioritárias em detrimento das minoritárias.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="pt"
        title="Como funciona o nosso SVM: a tecnologia por trás do Scan Sonoro"
        date="2026-04-11"
        author="AutoDiag EU"
        readingTime={11}
        category="Tecnologia"
      >
        <p>
          Se tem curiosidade em saber o que realmente acontece
          quando carrega no botão &laquo;iniciar scan&raquo; da app
          AutoDiag EU, o que se segue e para si. Sem generalidades
          de marketing: um verdadeiro tour pela pipeline, camada a
          camada, com as escolhas técnicas que fizemos e as razões
          por trás. O sistema corre num backend Python com
          scikit-learn e processa cada gravação em sete etapas
          distintas, sete camadas que transformam um ficheiro áudio
          bruto num diagnóstico claro e numa pontuação de confiança.
        </p>

        <h2>Camada 1: verificação de qualidade</h2>
        <p>
          Antes de qualquer analise, verifica-se se a gravação e
          explorvel. Volume muito baixo? Recusa-se. Saturação
          detetada? Recusa-se. Duração insuficiente (menos de 3
          segundos)? Recusa-se. Ruído de fundo a esmagar o sinal
          motor? Avisa-se o utilizador. Esta porta de qualidade,
          implementada com librosa, evita dar resultados fantasiosos
          a partir de gravações ruins. E um investimento que
          aumenta a fiabilidade efetiva do sistema em condições
          reais.
        </p>

        <h2>Camada 2: redução de ruído</h2>
        <p>
          Mesmo com uma boa gravação, há sempre ruído parasita:
          vento, tráfego, aquecimento do habitáculo, vozes
          envolventes. A camada 2 aplica um filtro de Wiener via a
          biblioteca noisereduce para estimar o ruído de fundo e
          retira-lo sem danificar o sinal útil. O filtro funciona
          sobre uma estimação espectral: identifica as bandas de
          frequência dominadas pelo ruído estacionário e reduz ai
          a amplitude, preservando os transitórios que são a
          informação interessante.
        </p>

        <h2>Camada 3: extração das 56 características</h2>
        <p>
          E aqui que o áudio se torna matemática. O sinal e
          dividido em janelas de 25&nbsp;ms que se sobrepõem, cada
          janela passa por uma transformada de Fourier, depois por
          uma projeção sobre a escala Mel que corresponde a
          perceicao humana do timbre, e depois por uma
          transformada cosseno discreta que produz os 40
          coeficientes MFCC. Adicionam-se 5 características
          espectrais (centroide espectral, largura de banda,
          rolloff, fluxo espectral, contraste por banda) e algumas
          métricas temporais como a envolvente de energia e a taxa
          de passagem por zero. Total: 56 valores numéricos por
          gravação.
        </p>

        <h2>Camada 4: classificação pelo SVM</h2>
        <p>
          O vetor de 56 valores e passado ao classificador SVM. O
          modelo foi treinado sobre 3963 gravações etiquetadas, com
          uma repartição aproximada de 80&nbsp;% treino e
          20&nbsp;% teste. O kernel RBF projeta os dados num
          espaço de dimensão infinita onde as fronteiras entre
          classes se tornam lineares. Os hiperparametros C
          (regularização) e gamma (largura do kernel) foram
          otimizados por grid search com validação cruzada em 5
          folds. Resultado final: 91.3&nbsp;% de precisão sobre o
          set de teste independente.
        </p>

        <h2>Camada 5: fusão OBD2</h2>
        <p>
          Se houver um dongle OBD2 ligado durante o scan, o
          sistema recupera os códigos de avaria ativos e os dados
          em tempo real (regime, carga, temperatura, tensões de
          sondas). Essas informações são cruzadas com a predição
          áudio através de um sistema de regras especializadas:
          um código{" "}
          <Link href="/pt/codes/p0300">P0300</Link> reforça uma
          predição misfire, um{" "}
          <Link href="/pt/codes/p0420">P0420</Link> reforça
          exhaust leak, um{" "}
          <Link href="/pt/codes/p0325">P0325</Link> reforça knock,
          etc. A fusão pode aumentar a confiança final em vários
          pontos quando as duas fontes concordam, ou baixa-lá
          quando divergem.
        </p>

        <h2>Camada 6: interpretação pela Claude API</h2>
        <p>
          A saída bruta do SVM e útil para um mecânico mas
          difícil de ler para um condutor. A camada 6 usa a
          Claude API para transformar a predição numa mensagem
          clara em português: explicação da avaria, causas
          prováveis, gravidade, custo aproximado, gestos imediatos
          a fazer. Importante: a Claude nunca recebe o áudio
          bruto. Recebe apenas a classe predita, a confiança e o
          contexto OBD2. A percentagem de confiança vem sempre do
          SVM, nunca da Claude. E uma regra absoluta da pipeline.
        </p>

        <h2>Camada 7: visualização e limiares</h2>
        <p>
          A ultima camada, no frontend, aplica os limiares de
          confiança para determinar a cor e o tom da mensagem.
          Pelo menos 80&nbsp;% de confiança: verde, diagnóstico
          fiável, ação recomendada. Entre 60 e 79&nbsp;%: laranja,
          a vigiar, segundo scan aconselhado. Entre 30 e
          59&nbsp;%: amarelo claro, resultado indicativo. Abaixo
          de 30&nbsp;%: cinzento, não conclusivo, pode repetir em
          melhores condições. Esses limiares foram calibrados
          sobre dados reais para equilibrar sensibilidade e
          especificidade.
        </p>

        <h2>Porque esta escolha de arquitetura</h2>
        <p>
          Podíamos ter ido por um CNN deep learning, na moda há
          dez anos. Não o fizemos por três razões: o tamanho do
          dataset (3963 e confortável para SVM, justo para CNN),
          a restrição de latência (30&nbsp;ms para SVM, varias
          centenas de ms para um CNN clássico) e a
          interpretabilidade (com SVM pode-se remontar as
          frequências influentes, com rede profunda e mais
          difícil). O SVM e uma escolha pragmática, não uma
          limitação. Quando o nosso dataset atingir 15&nbsp;000
          amostras, provavelmente passaremos a um modelo híbrido
          CNN + SVM, mas a arquitetura em 7 camadas manter-se-a.
          Para ir mais longe, leia{" "}
          <Link href="/pt/blog/sons-inaudiveis-ia-deteta-o-que-ouvido-nao-consegue">
            os sons inaudiveis que a IA capta
          </Link>{" "}
          e a{" "}
          <Link href="/pt/blog/11-avarias-motor-detetaveis-analise-sonora">
            lista das 11 classes detetáveis
          </Link>
          .
        </p>
      </ArticleLayoutV2>
    </>
  );
}
