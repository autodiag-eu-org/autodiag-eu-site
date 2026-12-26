import Link from "next/link";
import { ArticleLayout } from "../_shared/ArticleLayout";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticlePT10CodigosErroEuropa() {
  const faq: FaqItem[] = [
    {
      q: "Qual é o código OBD2 mais frequente na Europa?",
      a: "P0420 (eficácia do catalisador abaixo do limite) é de longe o mais frequente em carros europeus com mais de 8 anos. É causado muitas vezes por uma sonda lambda envelhecida ou por um catalisador fatigado.",
    },
    {
      q: "Posso passar a IPO com um código ativo?",
      a: "Não. Desde 2018, uma luz MIL acesa é causa de reprovação grave. Mesmo que o código esteja apenas guardado e a luz apagada, alguns inspetores leem na mesma. Resolva sempre a causa, não apague apenas.",
    },
    {
      q: "Todos os códigos P afetam o motor?",
      a: "Os códigos P (Powertrain) afetam motor e transmissão. Os C afetam o chassis (ABS, ESP), os B a carroçaria (airbag, climatização) e os U o barramento CAN e a comunicação entre centralinas.",
    },
    {
      q: "Quanto custa a reparação mais cara desta lista?",
      a: "Um catalisador original para P0420 pode custar 700 a 1500 EUR em Portugal, mais em marcas premium. Um catalisador adaptável custa 200 a 460 EUR. A sonda lambda como verdadeira causa custa apenas 70 a 150 EUR.",
    },
    {
      q: "Posso ler estes códigos com o telemóvel?",
      a: "Sim. Um adaptador ELM327 Bluetooth (desde 20 EUR) combinado com o AutoDiag EU lê os dez códigos em segundos e explica-os em português. Sem diagnóstico caro na oficina.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayout
        locale="pt"
        title="Os 10 códigos de erro OBD2 mais frequentes na Europa"
        date="2026-04-10"
        author="AutoDiag EU"
        readingTime={11}
        category="Códigos de erro"
      >
        <p>
          De Lisboa a Berlim: os mesmos dez códigos OBD2 são responsáveis
          por cerca de 75 por cento das luzes do motor acesas na Europa.
          Graças à norma OBD2 imposta pela UE, os códigos significam o
          mesmo num Renault em Paris, num Fiat em Roma ou num Opel em
          Lisboa. Aqui está o nosso top 10 para 2026, com causas
          habituais e preços reais em Portugal.
        </p>

        <h2>
          1. <Link href="/pt/codes/p0420">P0420</Link> &mdash; Eficácia do
          catalisador
        </h2>
        <p>
          O líder absoluto. A sonda lambda posterior deteta que o
          catalisador já não converte poluentes suficientes. Causas:
          sonda lambda envelhecida (70 a 150 EUR), catalisador fatigado
          (adaptável 200 a 460 EUR, original 700 a 1500 EUR), fuga no
          escape antes do catalisador. Antes de qualquer reparação,
          verifique os valores das sondas em tempo real.
        </p>

        <h2>
          2. <Link href="/pt/codes/p0171">P0171</Link> &mdash; Mistura
          pobre (banco 1)
        </h2>
        <p>
          A centralina deteta pouco combustível na mistura. Causas:
          entrada de ar no coletor, caudalímetro sujo (limpeza 15 EUR,
          substituição 100 a 220 EUR), injetor defeituoso. Típico em
          carros com mais de 120&thinsp;000 km.
        </p>

        <h2>
          3. <Link href="/pt/codes/p0300">P0300</Link> &mdash; Falhas de
          ignição aleatórias
        </h2>
        <p>
          Vários cilindros têm falhas de ignição. Causas: velas gastas
          (30 a 100 EUR), bobine de ignição defeituosa (50 a 170 EUR por
          unidade), injetores sujos, bateria fraca. Se a luz piscar,
          oficina imediatamente &mdash; risco para o catalisador.
        </p>

        <h2>
          4. <Link href="/pt/codes/p0442">P0442</Link> &mdash; Fuga EVAP
          pequena
        </h2>
        <p>
          O sistema de recuperação de vapores de combustível tem uma
          pequena fuga. A causa mais comum: tampão do depósito mal
          fechado (0 EUR para apertar, 15 EUR para um novo). Outras
          causas: válvulas EVAP defeituosas (50 a 130 EUR), cânister com
          fuga.
        </p>

        <h2>
          5. <Link href="/pt/codes/p0128">P0128</Link> &mdash; Líquido de
          refrigeração não atinge a temperatura
        </h2>
        <p>
          O motor não aquece o suficiente. Quase sempre um termóstato
          bloqueado aberto (peça 20 a 70 EUR, mão de obra 70 a 130 EUR).
          Às vezes um sensor de temperatura defeituoso. Este código
          provoca consumo excessivo.
        </p>

        <h2>6. P0113 &mdash; Sensor de temperatura do ar de admissão</h2>
        <p>
          Um sensor IAT sujo ou obstruído envia valores irrealistas.
          Limpeza 15 EUR, substituição 30 a 100 EUR. Aparece muitas vezes
          em conjunto com P0171.
        </p>

        <h2>7. P0401 &mdash; Fluxo EGR insuficiente</h2>
        <p>
          A válvula de recirculação de gases está carbonizada ou
          bloqueada. Limpeza 70 a 170 EUR, substituição 260 a 620 EUR.
          Típico em diesel com muito uso urbano.
        </p>

        <h2>8. P0455 &mdash; Fuga EVAP grande</h2>
        <p>
          Como P0442 mas maior. Tampão defeituoso, tubo EVAP partido ou
          cânister rachado. Custo 25 a 260 EUR conforme a causa.
        </p>

        <h2>9. P0172 &mdash; Mistura rica (banco 1)</h2>
        <p>
          O oposto de P0171. Regulador de pressão defeituoso, injetor
          com fuga, caudalímetro alterado. Sem resolver: consumo elevado
          e danos ao catalisador. Custo 90 a 460 EUR conforme a causa.
        </p>

        <h2>10. P0011 &mdash; Posição da árvore de cames adiantada</h2>
        <p>
          Distribuição variável desajustada. Quase sempre solenoide VVT
          obstruído por óleo velho ou corrente de distribuição gasta.
          Óleo adequado, solenoide 70 a 170 EUR, corrente 750 a 1800 EUR.
        </p>

        <h2>Conclusão</h2>
        <p>
          Estes dez códigos cobrem cerca de três quartos dos casos de
          luz do motor acesa na Europa. Com um adaptador ELM327 por 20
          EUR e o AutoDiag EU, identifica o código em segundos, percebe
          a causa e vê os custos típicos &mdash; antes de ir à oficina.
          Assim evita surpresas no orçamento.
        </p>
      </ArticleLayout>
    </>
  );
}
