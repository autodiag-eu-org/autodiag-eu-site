import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticlePTDesgastePastilhasVisao() {
  const faq: FaqItem[] = [
    {
      q: "Como medir a espessura de uma pastilha sem desmontar a roda?",
      a: "A Visão IA fotografa a pastilha através dos raios da jante, usando a lanterna do telemóvel. Mede a parte visível com uma precisão de cerca de 0.5&nbsp;mm calibrando-se sobre o diâmetro do disco detetado. E preciso desde que a captura seja nítida e bem iluminada.",
    },
    {
      q: "A partir de que espessura e preciso trocar as pastilhas?",
      a: "Uma pastilha nova mede 10 a 12&nbsp;mm. A 4&nbsp;mm deve planear a troca em três meses. A 3&nbsp;mm o sensor de desgaste vai roçar em breve o disco e provocar um chiado. A 2&nbsp;mm anda sobre a placa de suporte e danifica o disco: troca imediata e provável substituição do disco.",
    },
    {
      q: "O que e um disco empenado ou riscado?",
      a: "Um disco em bom estado e liso e brilhante com algumas estrias finas. Um disco riscado apresenta sulcos profundos causados por pastilhas gastas até a placa metálica. Um disco empenado esta deformado, o que provoca vibrações no pedal ao travar. A Visão IA deteta ambos os defeitos numa foto.",
    },
    {
      q: "O que significa um tom azul num disco?",
      a: "O azulamento aparece quando o disco sofreu sobreaquecimento severo. A oxidação do metal a alta temperatura da esse tom azul-violeta. E sinal de pinça encravada, conduto obstruído ou uso intensivo em montanha. O disco deve ser substituído porque as suas propriedades mecânicas estão alteradas.",
    },
    {
      q: "Quanto custa trocar pastilhas e discos?",
      a: "Um jogo de pastilhas dianteiras de gama media custa entre 60 e 120&nbsp;EUR. Um jogo de discos entre 90 e 200&nbsp;EUR. A mão de obra conta 80 a 150&nbsp;EUR por eixo. Total realista: 250 a 450&nbsp;EUR a frente, um pouco menos atrás. Antecipar permite escolher o momento e comparar orçamentos.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="pt"
        title="Desgaste de pastilhas e discos: o que a Visão IA deteta através das jantes"
        date="2026-04-13"
        author="AutoDiag EU"
        readingTime={9}
        category="Visao IA"
      >
        <p>
          Os travões são a peça mais importante do seu carro
          &mdash; mais do que o motor, mais do que a caixa, mais do
          que a suspensão. Porque um travão que falha e um acidente.
          O problema e que ninguém olha realmente para as pastilhas.
          Anda-se, trava-se, espera-se o chiado. Esse chiado chega
          tarde: quando o ouve provavelmente já danificou o disco. A
          Visão IA resolve exatamente esse problema: mede a sua
          pastilha sem desmontar, fotografando através dos raios da
          jante. Alguns segundos por roda e sabe onde esta.
        </p>

        <h2>A captura que funciona</h2>
        <p>
          Vire o volante totalmente a direita para expor a pastilha
          dianteira esquerda. A parte vertical fica acessível entre
          dois raios da jante. Ligue a lanterna do telemóvel,
          posicione a objetiva entre os raios, estabilize, tire a
          foto. Repita na roda oposta. A app reconhece a geometria
          de uma pinça, isola a pastilha, mede a altura visível em
          pixels e converte para milímetros calibrando-se sobre o
          diâmetro do disco.
        </p>

        <h2>A hierarquia das medidas</h2>
        <p>
          Uma pastilha nova mede entre 10 e 12&nbsp;mm. A 6&nbsp;mm
          está a meia vida, indicador verde. A 4&nbsp;mm passa a
          laranja: planeie a troca em 3 meses. A 3&nbsp;mm o sensor
          de desgaste começa a tocar no disco e em breve ouvira um
          chiado característico &mdash; alerta vermelho. A 2&nbsp;mm
          ou menos e critico: o material aproxima-se perigosamente
          da placa metálica que, em contacto com o disco, irá risca-lo
          em poucos quilómetros. O{" "}
          
          chiar dos travões
          {" "}
          merece o seu próprio artigo.
        </p>

        <h2>O disco: o grande esquecido</h2>
        <p>
          Problema comum: os condutores trocam as pastilhas mas
          conservam os discos antigos. Por vezes e um erro. A Visão
          IA analisa também o disco visível e deteta três defeitos.
          Primeiro: o risco profundo. Se a superfície mostra sulcos
          nítidos, a pastilha anterior usou até ao metal, o disco não
          pode ser retificado. Segundo: o empeno. Um disco empenado
          provoca vibrações ao travar. A analise fotográfica não
          mede o empeno diretamente mas deteta os vestígios de
          desgaste assimétrico resultantes. Terceiro: o azulamento.
          Quando aqueceu até azular, a sua estrutura cristalina
          mudou, deve ser substituído.
        </p>

        <h2>Os sinais que acompanham a medida</h2>
        <p>
          A Visão IA não se contenta com a medida bruta. Olha também
          para o contexto. Uma pastilha ligeiramente vitrificada
          apresenta superfície lisa e brilhante, por vezes com
          reflexos envernizados: e uma pastilha que aqueceu demais,
          frequentemente por pinça encravada. Uma diferença marcada
          de desgaste entre pastilha interior e exterior e sinal de
          um pistão de pinça que não volta corretamente. Um desgaste
          assimétrico entre esquerda e direita do mesmo eixo sinaliza
          um problema hidráulico ou uma mangueira que incha sob
          pressão.
        </p>

        <h2>A ligação com o ruído de travão</h2>
        <p>
          A Visão IA deteta o visível, o{" "}
          
          scan sonoro de ruídos de travão
          {" "}
          deteta o audível. Juntos cobrem 95&nbsp;% dos problemas de
          travagem. Se vê uma pastilha a 4&nbsp;mm e já ouve um
          chiado cíclico, esta provavelmente para lá do uso normal:
          há provavelmente componente pinça ou pistão. Se vê uma
          pastilha a 5&nbsp;mm sem ruído, tem ainda três ou quatro
          meses para preparar a troca com calma.
        </p>

        <h2>O calculo de autonomia restante</h2>
        <p>
          Com o histórico de medidas sucessivas, a app calcula a sua
          velocidade de desgaste em milímetros por mil quilómetros.
          Muito variável conforme condutor: um urbanita gasta
          1.5&nbsp;mm por 10&nbsp;000&nbsp;km, um autoestradista 0.7,
          um condutor de montanha pode passar de 2. Conhecida a sua
          velocidade pessoal, a app projeta o momento de atingir
          3&nbsp;mm, depois 2&nbsp;mm. Planeia, compara orçamentos,
          escolhe oficina sem urgência.
        </p>

        <h2>As poupanças reais</h2>
        <p>
          Antecipar a troca poupa duas rubricas. Primeiro: a
          intervenção de urgência com imobilização custa 30 a
          60&nbsp;EUR mais que uma marcação planeada. Segundo: se
          espera demasiado e danifica o disco, passa de um jogo de
          pastilhas a 100&nbsp;EUR a um conjunto pastilhas+discos a
          250&nbsp;EUR, com mão de obra quase dobrada. Em quatro
          anos de uso típico na Europa, são 300 a 600&nbsp;EUR
          poupados só em travões. Se combinar com a{" "}
          
            preparação da IPO
          {" "}
          e um scan OBD2 regular (vigie o{" "}
          <Link href="/pt/codes/p0325">código P0325 knock</Link> que
          pode sinalizar aquecimento anormal), tem a equação
          completa: Visão IA + Scan Sonoro + OBD2 = veiculo sem maus
          inesperados.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
