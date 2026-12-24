import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticlePTVisaoIAFugasSobCarro() {
  const faq: FaqItem[] = [
    {
      q: "Como distingue a Visão IA uma fuga de óleo de uma de liquido de refrigeração?",
      a: "O modelo analisa três sinais em simultâneo: a cor da mancha (castanho-preto para óleo motor, verde/laranja/rosa para refrigerante), a viscosidade estimada pela forma da aureola, e a posição sob o veiculo. Uma mancha verde flúor em frente ao motor = refrigerante a 95&nbsp;%. Uma mancha castanho-preta ao centro = óleo motor.",
    },
    {
      q: "A partir de que tamanho devo preocupar-me?",
      a: "Abaixo de 2&nbsp;cm falamos de transudação: vigiar, não urgente. Entre 2 e 10&nbsp;cm, a junta ou tubo cansa a sério, preveja intervenção em 15 dias. Acima de 10&nbsp;cm ou se a mancha reaparece em horas: não ande, reboque aconselhado.",
    },
    {
      q: "Posso andar se vir uma gota por dia sob o carro?",
      a: "Sim, mas verifique o nível afetado de três em três dias. Uma gota de óleo por dia equivale a uns 30&nbsp;ml por mês: tem de compensar. Se for liquido de travões, pare de andar imediatamente, o circuito não tolera qualquer perda.",
    },
    {
      q: "E preciso por algo sob o carro para a deteção?",
      a: "Um simples cartão branco A4 posto no chão antes de estacionar toda a noite chega. De manhã fotografa o cartão: a IA gere melhor os contrastes sobre fundo claro e mede a mancha com precisão.",
    },
    {
      q: "A Visão IA substitui uma visita a oficina?",
      a: "Não, avisa-o. Diz-lhe o que foge, onde e com que gravidade, e encaminha para a reparação certa. A oficina continua indispensável para intervir, mas chega com um dossier claro em vez de um orçamento aberto.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="pt"
        title="Visão IA: detetar fugas sob o seu carro com um telemóvel"
        date="2026-04-13"
        author="AutoDiag EU"
        readingTime={9}
        category="Visao IA"
      >
        <p>
          Faz marcha-atrás de manhã e vê uma mancha no betão. Primeiro
          reflexo: apertar os olhos e perguntar se já estava ontem.
          Segundo reflexo, a partir de agora: tirar o telemóvel. A
          Visão IA do AutoDiag EU identifica em segundos o que foge,
          onde e com que severidade. Sem ser mecânico, sem cheirar o
          liquido nem molhar um dedo.
        </p>

        <h2>A foto que vale um diagnóstico</h2>
        <p>
          O principio e simples: fotografa a mancha no chão, a app
          analisa três dimensões em paralelo. Primeira: a cor dominante
          calibrada pela luz ambiente. Segunda: textura e viscosidade
          estimadas pela forma do bordo e da aureola. Terceira: a
          posição sob o veiculo — o utilizador indica onde estava a
          roda da frente esquerda e o modelo triangula a origem
          provável.
        </p>

        <h2>O catálogo cromático dos líquidos</h2>
        <p>
          Cada liquido de um carro tem a sua assinatura. O óleo motor
          começa âmbar e torna-se castanho-preto após alguns milhares
          de quilómetros: gorduroso, denso, cai sob o bloco. O
          refrigerante existe em verde flúor, laranja, rosa ou amarelo
          conforme a química (IAT, OAT, HOAT) — fluido, ligeiramente
          adocicado, perto do radiador ou tubos. O liquido de travões
          e transparente a amarelo palha, muito fluido, foge perto das
          rodas ou do cilindro mestre. A transmissão automática e
          vermelha cereja nova, castanha usada. A direção assistida e
          vermelha âmbar. O lava-vidros azul claro. Essa e a paleta.
        </p>

        <h2>A gravidade pelo caudal</h2>
        <p>
          Duas manchas idênticas não contam a mesma história. Uma
          mancha de 10&nbsp;cm após 8 horas estacionado e um alerta
          sério: cerca de 200&nbsp;ml por noite. A mesma acumulada em
          três semanas e uma transudação a vigiar. Por isso a app
          pergunta há quanto tempo o carro esta estacionado. Com esse
          dado calcula um caudal em ml/h e classifica em quatro
          níveis: transudação, fuga lenta, fuga moderada, fuga critica.
        </p>

        <h2>Apanhar a junta antes da quebra</h2>
        <p>
          O interesse desta deteção precoce não e estético. Um retentor
          de cambota a transudar custa 180 a 350&nbsp;EUR a trocar.
          Ignorado seis meses, chega ao volante motor e contamina a
          embraiagem: fatura salta para 1400&nbsp;EUR. Um tubo de
          radiador a gotejar custa 60&nbsp;EUR. O mesmo tubo que
          rebenta na autoestrada sobreaquece o motor e parte a junta
          da cabeça: 2000&nbsp;EUR mínimo. A Visão IA da uma ou duas
          semanas de avanço.
        </p>

        <h2>Quando andar, quando rebocar</h2>
        <p>
          O sistema da uma recomendação clara no fim da analise.
          Transudação ligeira: andar normalmente e passar na oficina
          durante a semana. Fuga lenta: verificar nível antes de cada
          trajeto, reparação em 15 dias. Fuga moderada: trajetos ao
          estritamente necessário, reparação em 48 horas. Fuga critica
          de liquido de travões ou refrigerante importante: não andar,
          reboque obrigatório. Mesma lógica que o{" "}
          <Link href="/pt/codes/p0128">código P0128</Link> — antecipar
          custa sempre menos.
        </p>

        <h2>O que a foto não pode fazer</h2>
        <p>
          A Visão IA identifica liquido e gravidade, mas não substitui
          um diagnóstico mecânico completo. Não diz qual junta
          exatamente está em causa — será precisa inspeção em
          elevador. Não deteta fugas internas que não saem ao chão,
          como uma junta de cabeça que manda refrigerante para o óleo.
          Para esses casos, o{" "}
          
            Scan Sonoro motor
          {" "}
          toma o testemunho.
        </p>

        <h2>O protocolo que funciona</h2>
        <p>
          O método com melhores resultados: estacione em chão claro,
          liso e seco. Se o chão for escuro, deslize um cartão branco
          A4 sob o veiculo antes de desligar o motor. Deixe repousar
          duas horas mínimo, idealmente toda a noite. De manhã,
          agache-se a um metro, enquadre a mancha com uma referência
          no chão (moeda, chave) para a escala. Lance o scan. Em três
          segundos sabe o que foge. Faca a foto da mesma forma na
          semana seguinte para seguir a evolução.
        </p>

        <h2>Combinar com o checkup mensal</h2>
        <p>
          A deteção de fugas e a primeira etapa de um{" "}
          <Link href="/pt/blog/checkup-visual-ia-5-pontos-veiculo-saudavel">
            checkup visual em cinco pontos
          </Link>{" "}
          que pode fazer em cinco minutos por mês. Outros pontos:
          desgaste de pneus, pastilhas através dos raios, níveis sob o
          capot, iluminação exterior. Se também tiver dongle OBD2,
          pense no{" "}
          <Link href="/pt/codes/p0420">código P0420</Link> que
          frequentemente acompanha uma fuga de óleo que atingiu o
          catalisador. As duas tecnologias — Visão e Scan Sonoro —
          completam-se.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
