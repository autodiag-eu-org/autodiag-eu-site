import Link from "next/link";
import { ArticleLayout } from "../_shared/ArticleLayout";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticlePTLerCodigosOBD2Telemovel() {
  const faq: FaqItem[] = [
    {
      q: "Que adaptador ELM327 é recomendado em Portugal?",
      a: "Um adaptador Bluetooth Vgate (iCar 2 ou iCar Pro) custa 20 a 40 EUR e funciona bem com Android. Os clones chineses a 10 EUR são muitas vezes imprecisos. Para iPhone precisa de um adaptador BLE (Bluetooth Low Energy), não Bluetooth clássico.",
    },
    {
      q: "É legal ler os códigos OBD2 em Portugal?",
      a: "Sim, totalmente. A porta OBD2 é um padrão legal obrigatório para diagnóstico. Pode ler as vezes que quiser. Apagar códigos antes da IPO é arriscado: os monitores de prontidão são reiniciados e o inspetor pode detetar.",
    },
    {
      q: "A partir de que ano o meu carro tem porta OBD2?",
      a: "Na Europa, os carros a gasolina desde 2001 e os diesel desde 2004 têm OBD2 obrigatório. Os anteriores só têm conectores próprios da marca que não funcionam com ELM327.",
    },
    {
      q: "Onde fica a porta OBD2?",
      a: "Em 90 por cento dos casos, por baixo do volante à esquerda da coluna de direção. Em alguns modelos atrás de uma tampa, na consola central ou no porta-luvas. O manual do carro indica a localização exata.",
    },
    {
      q: "Posso ver dados em tempo real também?",
      a: "Sim. O AutoDiag EU mostra dados em tempo real: rpm, temperatura do líquido de refrigeração, sonda lambda, caudalímetro e correção de combustível. Assim pode detetar problemas antes de serem guardados como código.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayout
        locale="pt"
        title="Como ler códigos OBD2 com o telemóvel"
        date="2026-04-10"
        author="AutoDiag EU"
        readingTime={9}
        category="Tutorial"
      >
        <p>
          Ler um código de erro numa oficina em Portugal custa entre 25 e
          60 EUR, e até 90 EUR num concessionário. O absurdo: o mecânico
          liga um adaptador, lê o código e passa-lhe a fatura. Com 20 EUR
          para um adaptador ELM327 e uma app gratuita como o AutoDiag EU,
          faz exatamente o mesmo em menos de 60 segundos. Aqui está o
          guia passo a passo.
        </p>

        <h2>O que é o OBD2?</h2>
        <p>
          OBD2 significa &laquo;On-Board Diagnostics 2&raquo;. Desde 2001
          (gasolina) e 2004 (diesel), todos os carros novos matriculados
          na UE têm uma porta padronizada de 16 pinos. Por ela, oficinas
          (e você!) podem ler códigos de erro, dados em tempo real e
          valores de emissões. Os códigos são internacionais: um P0420
          num SEAT significa o mesmo que num Renault.
        </p>

        <h2>Passo 1: Escolha o adaptador certo</h2>
        <p>
          O famoso <strong>chip ELM327</strong> é o padrão de facto.
          Encontra-o em centenas de adaptadores a partir de 10 EUR. As
          nossas recomendações para Portugal:
        </p>
        <ul>
          <li>
            <strong>Vgate iCar 2 Bluetooth (25 EUR):</strong> fiável com
            Android.
          </li>
          <li>
            <strong>Vgate iCar Pro BLE (40 EUR):</strong> compatível com
            iPhone (Bluetooth Low Energy) e Android.
          </li>
          <li>
            <strong>OBDLink MX+ (90 EUR):</strong> solução profissional
            rápida para marcas premium.
          </li>
        </ul>
        <p>
          Evite adaptadores abaixo de 15 EUR. Costumam trazer chips
          falsos, dão dados imprecisos e são incompatíveis com
          protocolos CAN recentes.
        </p>

        <h2>Passo 2: Instale o AutoDiag EU</h2>
        <p>
          O AutoDiag EU está em beta fechada no Android: peça o seu acesso
          neste site. Sem cartão. Abra a app. Tem uma breve apresentação
          em três ecrãs e chega ao ecrã principal.
        </p>

        <h2>Passo 3: Ligue o adaptador</h2>
        <p>
          Procure a porta OBD2. Em 90 por cento dos casos fica debaixo
          do volante à esquerda da coluna de direção. Em alguns modelos
          escondida atrás de uma tampa (BMW, Audi). Rode a chave para a
          posição II (ignição, sem arrancar) ou ligue o motor. O
          adaptador deve mostrar um LED vermelho e outro azul.
        </p>

        <h2>Passo 4: Emparelhe por Bluetooth</h2>
        <p>
          Vá às definições Bluetooth do telemóvel e procure
          &laquo;OBDII&raquo; ou &laquo;Vgate&raquo;. O código padrão e{" "}
          <strong>1234</strong> ou <strong>0000</strong>. Uma vez
          emparelhado, liga-se automaticamente. Abra o AutoDiag EU e a
          app deteta o adaptador e estabelece a ligação OBD2.
        </p>

        <h2>Passo 5: Leia os códigos de erro</h2>
        <p>
          Toque em &laquo;Ler códigos&raquo;. Em cinco segundos vê todos
          os códigos ativos e guardados. Cada código é explicado em
          português com causas típicas e faixa de preços. Exemplos:{" "}
          <Link href="/pt/codes/p0420">P0420</Link>,{" "}
          <Link href="/pt/codes/p0171">P0171</Link>,{" "}
          <Link href="/pt/codes/p0300">P0300</Link>. Pode partilhar os
          códigos por email ou guardar em PDF para discutir com a
          oficina.
        </p>

        <h2>Passo 6: Dados em tempo real e scan áudio</h2>
        <p>
          Além dos códigos, o AutoDiag EU oferece dados em tempo real:
          rpm, líquido de refrigeração, sonda lambda, caudalímetro e
          muitos outros. O scan áudio é útil: aproxime o telemóvel do
          motor e a IA analisa o som para detetar problemas típicos como
          rolamentos, batidas ou correias.
        </p>

        <h2>Passo 7: Apagar códigos &mdash; com cuidado</h2>
        <p>
          Apagar é possível mas lembre-se: a causa não desaparece. O
          código volta em 50 a 200 km. Sobretudo NÃO apague mesmo antes
          da IPO! Os monitores de prontidão são reiniciados e o inspetor
          deteta no momento. Primeiro resolva a causa, depois apague,
          depois conduza 200 km.
        </p>

        <h2>O que poupa por ano</h2>
        <p>
          Um condutor médio em Portugal acende a luz do motor 2 a 3
          vezes por ano. A 40 EUR por diagnóstico, são 80 a 120 EUR por
          ano. O adaptador de 25 EUR paga-se na primeira vez. Em 5 anos:
          mais de 400 EUR poupados &mdash; sem tocar numa peça.
        </p>

        <h2>Conclusão</h2>
        <p>
          Um adaptador de 25 EUR mais uma app gratuita substitui
          qualquer visita à oficina para simples diagnóstico. O AutoDiag
          EU faz tudo em português e explica cada código em linguagem
          clara. Mantém o controlo do seu carro &mdash; e da sua
          carteira.
        </p>
      </ArticleLayout>
    </>
  );
}
