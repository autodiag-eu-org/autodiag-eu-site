import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticlePT11AvariasSonoras() {
  const faq: FaqItem[] = [
    {
      q: "Porque 11 classes e não mais?",
      a: "Porque e o numero de classes para as quais temos dados etiquetados suficientes (mínimo 250 gravações por classe) para treinar um modelo SVM fiável. Abaixo desse limiar, o risco de falsos positivos torna-se demasiado alto. Adicionamos uma classe sempre que o dataset atinge o mínimo.",
    },
    {
      q: "O scan pode confundir duas avarias?",
      a: "Sim, e o limite natural de qualquer classificador. Um ruído de rolamento de baixa frequência pode confundir-se com folga de biela em 8&nbsp;% dos casos. Por isso o sistema mostra sempre uma confiança: abaixo de 60&nbsp;%, o resultado e marcado como &laquo;a vigiar&raquo; e recomenda-se um segundo scan.",
    },
    {
      q: "Qual a avaria mais fácil de detetar?",
      a: "As fugas de ar de admissão (air leak) tem a melhor precisão, cerca de 96&nbsp;%. O assobio agudo e continuo e muito distinto dos outros sons do motor. Ao contrário, as falhas de ignição (misfire) são mais difíceis a 87&nbsp;% porque por vezes confundem-se com um ralenti irregular normal em motor diesel.",
    },
    {
      q: "Quanto custa ignorar um ruído suspeito?",
      a: "Depende da avaria. Uma correia de distribuição que se parte em motor de interferência custa entre 2000 e 8000&nbsp;EUR de reparação. Uma chumaceira de cambota que cede destrói o motor completo, frequentemente mais de 4000&nbsp;EUR. Um assobio turbo ignorado pode custar 1500&nbsp;EUR de substituição.",
    },
    {
      q: "Motor frio ou quente para o scan?",
      a: "Ambos são úteis mas respondem a perguntas diferentes. A frio deteta folgas mecânicas e ruídos de arranque. A quente a temperatura normal deteta fugas de óleo, desgastes de rolamento quentes e estado do turbo. Ideal: fazer os dois e comparar.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="pt"
        title="11 avarias de motor detetáveis por analise sonora IA"
        date="2026-04-11"
        author="AutoDiag EU"
        readingTime={10}
        category="Diagnostico"
      >
        <p>
          Aqui tem a lista completa das 11 classes de avarias que o
          Scan Sonoro AutoDiag EU sabe reconhecer hoje. Cada uma foi
          treinada sobre centenas de gravações reais, etiquetadas a
          mão, cobrindo motores gasolina, diesel, GPL, híbridos e
          turbo. Para cada avaria: a assinatura sonora, o risco se
          ignorar e uma ordem de grandeza do custo de reparação na
          Europa.
        </p>

        <h2>1. Batida motor (knock)</h2>
        <p>
          Um som metálico, frequentemente descrito como &laquo;berlindes
          numa caixa&raquo;, que aparece sob carga ou na reaceleracao.
          Causa comum: auto-ignição devido a carburante de ma
          qualidade ou sensor de knock defeituoso, por vezes
          desgaste de chumaceira. Custo: de 40&nbsp;EUR (troca de
          velas) a 3500&nbsp;EUR (retificação bloco motor). O scan
          distingue uma batida leve (aviso) de uma severa (paragem
          imediata).
        </p>

        <h2>2. Ruído de rolamento (bearing noise)</h2>
        <p>
          Um ronco surdo, a baixa frequência (50-200&nbsp;Hz), que
          varia com o regime. Indica uma chumaceira de biela,
          cambota ou árvore de cames fatigada. Custo: se detetado
          cedo, 300 a 800&nbsp;EUR de chumaceiras. Se ignorado,
          rotura motor completa, 3500 a 6000&nbsp;EUR. E a avaria
          onde a deteção precoce traz o maior retorno.
        </p>

        <h2>3. Fuga de ar de admissão (air leak)</h2>
        <p>
          Um assobio agudo, continuo, frequentemente mais forte ao
          ralenti do que em alto regime. Uma manga de admissão
          rachada, uma junta de coletor fatigada, uma tomada de ar
          no corpo da borboleta. Frequentemente correlacionado com
          código{" "}
          <Link href="/pt/codes/p0171">P0171 &mdash; mistura pobre</Link>.
          Custo: 15 a 200&nbsp;EUR se detetar cedo, contra 400 a
          800&nbsp;EUR se a sonda lambda acabar por sofrer.
        </p>

        <h2>4. Fuga de escape (exhaust leak)</h2>
        <p>
          Um sopro ritmado no tempo de explosão, frequentemente mais
          forte a frio. Junta de coletor, fissura de flexível, braga
          solta depois do catalisador. Impacto direto na depuração
          e frequentemente no código{" "}
          <Link href="/pt/codes/p0420">P0420</Link>. Custo: 80 a
          450&nbsp;EUR conforme o local.
        </p>

        <h2>5. Assobio turbo (turbo whistle)</h2>
        <p>
          Um assobio agudo que sobe com a carga, diferente do
          simples ruído de compressor normal. Pode indicar folga de
          eixo, fuga na canalização de ar ou wastegate a vibrar.
          Custo: 200 a 1800&nbsp;EUR conforme a avaria. Nunca
          ignorar: um turbo que cede pode enviar óleo para a
          admissão e destruir o motor.
        </p>

        <h2>6. Ruído de correia (belt noise)</h2>
        <p>
          Um chiado, frequentemente a frio ou com humidade. Correia
          de acessórios vitrificada, tensor fatigado, roldana
          encravada. Custo: 30 a 250&nbsp;EUR. Importante: uma
          correia de acessórios que se parte não e dramático, mas
          a correia de distribuição merece a sua própria categoria
          (ver classe 11).
        </p>

        <h2>7. Tique (tick)</h2>
        <p>
          Um tapping rápido e regular, alinhado ao regime motor.
          Frequentemente os impulsores hidráulicos (nível de óleo
          baixo, óleo muito velho) ou um injetor sujo. Custo: uma
          mudança de óleo com óleo de qualidade basta em 60&nbsp;%
          dos casos. Senão, limpeza de injetores ou troca de
          impulsores.
        </p>

        <h2>8. Ruído de injetor (injector noise)</h2>
        <p>
          Um estalar seco e rápido, concentrado em cima do motor,
          presente em diesel common rail e gasolina de injeção
          direta. Injetor encravado, mola fatigada, retorno de
          injetor com fuga. Custo: 80&nbsp;EUR (limpeza) a
          2000&nbsp;EUR (jogo completo em alguns motores premium).
        </p>

        <h2>9. Falhas de ignição (misfire)</h2>
        <p>
          Um batimento irregular, o motor que &laquo;tropeça&raquo;.
          Assinatura muito próxima do código{" "}
          <Link href="/pt/codes/p0300">P0300</Link>. Velas, bobinas,
          injetor morto, fuga de compressão. Custo: 15&nbsp;EUR
          (uma vela) a 900&nbsp;EUR (junta de cabeça).
        </p>

        <h2>10. Motor saudável (normal engine)</h2>
        <p>
          Não e uma avaria, mas e uma classe essencial: evita
          falsos positivos. Quando o scan sai &laquo;normal
          engine&raquo; com mais de 80&nbsp;% de confiança, sabe que
          nada visível está a derivar. E um boletim de saúde, não
          um diagnóstico.
        </p>

        <h2>11. Ruído de distribuição / correia dentada</h2>
        <p>
          Um ruído diferente das correias de acessórios: mais surdo,
          frequentemente mascarado pelo resto do motor, visível
          sobretudo para a IA que isola a assinatura espectral.
          Tensor de distribuição fatigado, correia a começar a
          saltar dentes, roldana de reenvio encravada. E a avaria
          mais cara de ignorar em motor de interferência: 2000 a
          8000&nbsp;EUR se parte. Leitura imperdivel:{" "}
          <Link href="/pt/blog/correia-distribuicao-gasta-detetar-pelo-som">
            detetar uma correia de distribuição gasta pelo som
          </Link>
          .
        </p>

        <h2>O que há a reter</h2>
        <p>
          Estas 11 classes cobrem cerca de 85&nbsp;% das avarias
          mecânicas encontradas em clientela em motores de menos de
          15 anos. A precisão global do modelo e de 91.3&nbsp;%.
          Quando vê uma predição acima dos 80&nbsp;%, aja rápido.
          Entre 60 e 80&nbsp;%, faca um segundo scan dentro da
          semana para confirmar. Abaixo de 60&nbsp;%, o sistema
          mantém-se prudente e mostra &laquo;indicativo&raquo;. Para
          entender em profundidade como funciona a deteção, leia{" "}
          <Link href="/pt/blog/como-funciona-svm-tecnologia-scan-sonoro">
            a tecnologia por trás do Scan Sonoro
          </Link>
          .
        </p>
      </ArticleLayoutV2>
    </>
  );
}
