import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticlePTAvariasMaisCaras2026() {
  const faq: FaqItem[] = [
    {
      q: "Qual a avaria mais cara num carro moderno?",
      a: "Num térmico, e a rotura de motor após falha de distribuição num motor de interferência: entre 4500 e 9000&nbsp;EUR para uma substituição completa. Num híbrido ou elétrico, e a bateria de alta tensão: de 3500 a 12&nbsp;000&nbsp;EUR sem mão de obra consoante o modelo.",
    },
    {
      q: "Qual a idade mais arriscada para as grandes avarias?",
      a: "Entre 8 e 14 anos para a maioria das avarias mecânicas pesadas. E o período em que a distribuição chega ao fim em muitos modelos, o turbo começa a fatigar, e as peças de desgaste intermédio acumulam os seus danos.",
    },
    {
      q: "Podem-se antecipar todas essas avarias?",
      a: "A maioria, sim. Um scan preventivo mensal combinando OBD2, som e visual apanha os sinais fracos em 80&nbsp;% dos casos. Os restantes 20&nbsp;% são defeitos brutais impossíveis de antecipar.",
    },
    {
      q: "As avarias dos híbridos são todas caras?",
      a: "Não. Um híbrido não plug-in comporta-se muitas vezes melhor que um térmico clássico nas avarias correntes: menos desgaste do motor de arranque, travões regenerativos que poupam as pastilhas. A bateria HV continua a ser o ponto caro, mas a sua vida ultrapassa frequentemente 15 anos ou 300&nbsp;000&nbsp;km.",
    },
    {
      q: "Garantia mecânica: vale a pena?",
      a: "Num seminovo de 6 a 10 anos, sim, desde que leia bem as exclusões. As boas cobrem turbo, caixa, motor, sem peças de desgaste. Conte 30 a 60&nbsp;EUR por mês para uma cobertura correta.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="pt"
        title="As avarias mais caras de 2026 e como evita-las"
        date="2026-04-15"
        author="AutoDiag EU"
        readingTime={11}
        category="Custos de reparacao"
      >
        <p>
          Um carro nunca se avaria quando lhe da jeito. Certas avarias
          custam mais que um carro usado inteiro, outras parecem
          modestas no orçamento mas explodem uma vez contados os danos
          colaterais. Este ranking das dez avarias mais caras em 2026
          baseia-se em casos reais dos nossos utilizadores e nas
          margens observadas nas redes independentes europeias.
        </p>

        <h2>1 &mdash; Turbo partido e as suas consequências</h2>
        <p>
          Margem: 1500 a 3000&nbsp;EUR para o turbo sozinho, até
          5000&nbsp;EUR com danos colaterais. Quando um turbo parte e o
          óleo vai para a admissão, o motor pode embalar-se e
          destruir-se em poucos segundos. Sinais prévios: assobio
          anormal, fumo azul, perda de potência progressiva. Deteccao
          precoce por scan sonoro.
        </p>

        <h2>2 &mdash; FAP entupido e linha de escape</h2>
        <p>
          Margem: 1000 a 2500&nbsp;EUR para substituição, 200 a 400 para
          limpeza. O FAP entope quando não se regenera corretamente:
          demasiada cidade, percursos curtos. Uma vez colmatado,
          provoca perda de potência, sobreconsumo e acaba por bloquear
          o veiculo em modo degradado.
        </p>

        <h2>3 &mdash; DSG e caixas robotizadas</h2>
        <p>
          Margem: 1500 a 4500&nbsp;EUR consoante o modelo. As DSG 7 a
          seco tem ma fama, as DSG 6 em banho de óleo envelhecem
          melhor. Sinais: solavancos ao mudar, vibrações ao arrancar,
          luz PRNDS. Uma mudança de óleo aos 60&nbsp;000&nbsp;km
          prolonga a sua vida.
        </p>

        <h2>4 &mdash; Válvula EGR e sistema de descontaminação</h2>
        <p>
          Margem: 400 a 1200&nbsp;EUR. A válvula EGR bloqueia por
          incrustações em diesel principalmente urbanos. Sintomas:
          solavancos, fumo negro, perda de potência, código{" "}
          <Link href="/pt/codes/p0420">P0420</Link> associado.
        </p>

        <h2>5 &mdash; Corrente ou correia de distribuição</h2>
        <p>
          Margem: 500 a 1200&nbsp;EUR para substituição preventiva,
          3500 a 6000&nbsp;EUR em caso de rotura em motor de
          interferência. A avaria mais rentável de antecipar. Mude
          sistematicamente nos intervalos do fabricante e oiça o seu
          motor.
        </p>

        <h2>6 &mdash; Catalisador</h2>
        <p>
          Margem: 800 a 2500&nbsp;EUR. O catalisador raramente morre
          sozinho: quase sempre e consequência de uma sonda lambda
          cansada, de uma mistura rica prolongada ou de um consumo de
          óleo que envenena os metais preciosos.
        </p>

        <h2>7 &mdash; Junta de cabeça</h2>
        <p>
          Margem: 1200 a 3500&nbsp;EUR. Frequentemente consequência de
          um sobreaquecimento. Sinais: fumo branco, bolhas no vaso de
          expansão, temperatura instável, óleo emulsionado.
        </p>

        <h2>8 &mdash; Bateria de alta tensão híbrida</h2>
        <p>
          Margem: 3500 a 12&nbsp;000&nbsp;EUR. A grande inquietação dos
          compradores de híbrido usado. Vida media excelente em Toyota
          Prius, Lexus, Honda.
        </p>

        <h2>9 &mdash; Centralina airbag ou ABS</h2>
        <p>
          Margem: 600 a 2000&nbsp;EUR. Uma centralina a falhar exige
          frequentemente uma codificação após substituição. Um código
          ABS ou airbag persistente deve ser levado a sério.
        </p>

        <h2>10 &mdash; Compressor de climatização</h2>
        <p>
          Margem: 700 a 1800&nbsp;EUR. Um compressor gripado danifica
          todo o circuito (expansor, evaporador, condensador). Sinal
          prévio: ruído metálico ao engatar o ar.
        </p>

        <h2>Antecipação: o seu melhor aliado</h2>
        <p>
          Nove destas dez avarias dão sinais fracos detetáveis muito
          antes da rotura completa. Um scan combinado som-OBD2-visão
          uma vez por mês durante 5 minutos apanha a maioria desses
          sinais antes de se tornarem faturas de quatro algarismos.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
