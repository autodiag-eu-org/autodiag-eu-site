import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticlePTPontuacaoSaudeVeiculo() {
  const faq: FaqItem[] = [
    {
      q: "Como e calculada a pontuação?",
      a: "Parte-se de 100 pontos. Cada anomalia detetada retira um numero de pontos conforme a sua gravidade, fonte e confiança associada. Um código OBD2 critico retira entre 15 e 25 pontos. Uma assinatura sonora anormal com mais de 80&nbsp;% de confiança retira entre 8 e 15 pontos. Um elemento visual como uma fuga maior retira entre 10 e 20 pontos. A pontuação final esta limitada a 100 e nunca e negativa.",
    },
    {
      q: "Que nota corresponde a que saúde?",
      a: "90 a 100: excelente, nenhuma ação. 75 a 89: bom estado, alguns pontos a vigiar. 60 a 74: correto mas vários elementos pedem atenção. 40 a 59: preocupante, reparar rápido. 0 a 39: degradado, intervenção urgente. Os limiares estão calibrados para não alarmar sem razão um carro que anda normalmente.",
    },
    {
      q: "Porque a confiança do SVM influencia a pontuação?",
      a: "Porque uma deteção a 55&nbsp;% não deve ser tratada como uma a 92&nbsp;%. O peso da penalização e proporcional a confiança. A 55&nbsp;%, retira-se 40&nbsp;% da penalização base. A 92&nbsp;%, 100&nbsp;%. Isto evita falsos positivos que fariam cair uma nota injustamente.",
    },
    {
      q: "A pontuação evolui no tempo?",
      a: "Sim, cada scan e guardado. Verá a curva de saúde do seu carro ao longo das últimas semanas ou meses. Uma tendência descendente fala mais do que um valor pontual. Se a sua nota cai de 92 para 78 em três meses, e um sinal claro de que algo se degrada progressivamente.",
    },
    {
      q: "A pontuação substitui uma IPO?",
      a: "Não, complementa-a. A IPO continua a ser a referência legal e não queremos substitui-lá. A pontuação saúde e um indicador pedagógico que o ajuda a preparar o carro antes da IPO e a evitar surpresas no dia.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="pt"
        title="Pontuação de saúde do veiculo: como calculamos a sua nota sobre 100"
        date="2026-04-14"
        author="AutoDiag EU"
        readingTime={9}
        category="Tecnologia"
      >
        <p>
          Um numero único que resume a saúde do seu carro e um velho
          sonho. As tentativas existem há anos, por vezes simplificadas
          ao extremo (numero de códigos por coeficiente) ou tão
          complexas que se tornam opacas. A pontuação AutoDiag EU foi
          pensada para ser robusta, compreensível e verificável. Eis
          como funciona.
        </p>

        <h2>Principio de base: 100 pontos a partida</h2>
        <p>
          Um carro perfeitamente saudável tem 100 pontos. Não pode
          ganhar nenhum, só perder. Cada scan calcula o total de
          penalizações das três fontes (OBD2, som, visão) e subtrai-o a
          100. Esta lógica inversa e intuitiva: quanto maior a nota,
          melhor.
        </p>

        <h2>Fonte 1: OBD2</h2>
        <p>
          Um código retira entre 5 e 25 pontos conforme a gravidade. Um
          código pending não confirmado retira metade de um confirmado.
          Um código histórico (apagado mas registado) ainda menos. Os
          códigos classificam-se em quatro níveis:
        </p>
        <p>
          Critico (20 a 25): falhas de ignição múltiplas, temperatura
          motor fora de gama, pressão de óleo baixa. Alto (12 a 18):
          lambda cansada, mistura rica ou pobre prolongada, EGR
          bloqueada. Médio (6 a 12): catalisador no limite, sensor ABS,
          airbag. Baixo (2 a 5): defeitos informativos, luzes
          secundarias. Exemplo: o{" "}
          <Link href="/pt/codes/p0420">código P0420</Link>, classificado
          médio.
        </p>

        <h2>Fonte 2: Scan Sonoro</h2>
        <p>
          Cada anomalia detetada pelo SVM tem um peso base e uma
          confiança. Penalização = peso base vezes confiança SVM, com
          limiar mínimo de 30&nbsp;% abaixo do qual não se aplica
          nada. Uma pancada motor a 85&nbsp;% de confiança com peso
          base 18 retira 15 pontos. Um tiquetaque a 62&nbsp;% com peso
          base 10 retira 6 pontos.
        </p>
        <p>
          As 11 classes do SVM tem pesos calibrados por gravidade
          motor: knock e bearing noise tem os pesos mais altos (desgaste
          mecânico profundo), belt noise e tick pesos médios, air leak
          e exhaust leak pesos médios a baixos.
        </p>

        <h2>Fonte 3: Visão IA</h2>
        <p>
          Cada achado visual classifica-se em três níveis. Menor (3 a
          5 pontos): resto de óleo seco, corrosão superficial ligeira,
          pneu com profundidade suficiente mas desgaste visível. Médio
          (8 a 12): fuga ativa, corrosão ativa, pastilha abaixo de
          4&nbsp;mm, pneu próximo do limite legal. Severo (15 a 20):
          fuga maior, ferrugem perfurante, pastilha em fim de vida,
          pneu no testemunho de desgaste. Estes pesos inspiram-se nos
          critérios da IPO europeia.
        </p>

        <h2>Fusão e limite</h2>
        <p>
          A soma bruta das penalizações e limitada a 100 para evitar
          notas negativas sem sentido. Há uma regra anti-duplicação:
          se um código OBD2 e um Scan Sonoro apontam a mesma avaria
          (por exemplo um{" "}
          <Link href="/pt/codes/p0300">P0300</Link> e um misfire
          sonoro), conta-se só a penalização maior, não as duas. Esta
          regra evita sobrepenalizar um carro com uma só avaria real
          detetada por duas fontes.
        </p>

        <h2>Interpretação honesta dos intervalos</h2>
        <p>
          Uma nota de 88 num carro de 10 anos e excelente. 88 num
          carro novo e correta mas não perfeita. O numero lê-se em
          contexto. A app mostra também o delta face a nota media de
          carros da mesma idade e motorização. Um Clio 4 de 2016 com
          82 pontos está na media e não deve preocupar. O mesmo com
          55 pontos exige atenção imediata.
        </p>

        <h2>A tendência conta mais que o valor</h2>
        <p>
          O que mais nos interessa não e a nota de hoje, e a derivada
          no tempo. Se o seu carro perde 15 pontos em dois meses, algo
          se passa. Se fica estável em 78 há um ano, e equilíbrio.
          Cada scan leva marca temporal e você vê a curva. Como o
          acompanhamento da tensão arterial ou glicemia em medicina:
          uma medida pontual diz pouco, uma série diz tudo.
        </p>

        <h2>Não e uma nota de oficina</h2>
        <p>
          Esta nota não e um veredicto de IPO nem uma opinião de
          mecânico. E um indicador pedagógico que o ajuda a entender o
          estado do seu carro e a tomar decisões informadas. Quando a
          nota desce, sabe onde olhar. Quando sobe após reparação, tem
          prova de que a intervenção serviu. Uma ferramenta, não um
          oráculo.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
