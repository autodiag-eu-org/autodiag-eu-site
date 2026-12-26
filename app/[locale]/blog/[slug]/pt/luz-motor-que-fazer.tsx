import Link from "next/link";
import { ArticleLayout } from "../_shared/ArticleLayout";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticlePTLuzMotorQueFazer() {
  const faq: FaqItem[] = [
    {
      q: "A luz do motor está acesa, posso continuar a conduzir?",
      a: "Se a luz estiver laranja fixa, pode continuar a conduzir com precaução e fazer um diagnóstico em breve. Se estiver a piscar, conduza devagar até uma oficina: geralmente indica falhas de ignição que podem destruir o catalisador em poucos quilómetros. Se for vermelha (temperatura, pressão do óleo), pare imediatamente.",
    },
    {
      q: "Quanto custa ler um código de erro numa oficina em Portugal?",
      a: "Em Portugal, a leitura de um código numa oficina custa entre 25 e 60 EUR, e até 90 EUR num concessionário. Com um adaptador ELM327 (desde 20 EUR) e a app AutoDiag EU, lê os seus códigos gratuitamente e as vezes que quiser.",
    },
    {
      q: "Apagar o código faz desaparecer o problema?",
      a: "Não. Apagar apenas remove a luz temporariamente, mas se a causa não for corrigida o código volta após 50 a 200 km. Pior: mesmo antes da IPO, apagar códigos coloca os monitores de prontidão em estado 'não prontos', o que o inspetor deteta imediatamente.",
    },
    {
      q: "A luz do motor pode apagar-se sozinha?",
      a: "Sim, em alguns casos. Se o problema foi pontual (por exemplo um tampão de depósito mal fechado com código P0442), a luz apaga-se após alguns ciclos de arranque. Mas não conte com isso: a maioria dos códigos exige intervenção.",
    },
    {
      q: "Quais são os códigos mais frequentes quando a luz acende?",
      a: "Os mais frequentes em carros europeus são P0420 (eficácia do catalisador), P0171 (mistura pobre), P0300 (falhas de ignição), P0442 (fuga EVAP pequena) e P0128 (termóstato). Juntos representam cerca de 60 por cento das luzes do motor acesas.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayout
        locale="pt"
        title="Luz do motor acesa: o que fazer?"
        date="2026-04-10"
        author="AutoDiag EU"
        readingTime={8}
        category="Guia prático"
      >
        <p>
          Acabou de acender no seu painel uma pequena luz laranja em forma
          de motor. Pergunta-se se deve parar imediatamente, chamar um
          reboque ou continuar a conduzir. Respire: em 90 por cento dos
          casos, essa luz não significa que o seu carro vai avariar em
          cinco minutos. Mas convém ouvi-la. Aqui está exatamente o que
          fazer, passo a passo.
        </p>

        <h2>1. Observe a cor e o comportamento da luz</h2>
        <p>
          A primeira informação útil é o estado da própria luz. Pode
          assumir três formas: laranja fixa, laranja a piscar ou vermelha.
          Cada uma tem um significado muito diferente.
        </p>
        <p>
          <strong>Laranja fixa:</strong> o caso mais comum. A centralina
          do motor detetou uma anomalia, mas não é crítica. Pode conduzir
          normalmente, terminar a sua viagem, voltar a casa. Mas nos
          próximos dias, faça um diagnóstico para perceber o problema.
          Quanto mais esperar, mais cara a fatura pode ficar.
        </p>
        <p>
          <strong>Laranja a piscar:</strong> a coisa torna-se séria. Quase
          sempre indica falhas de ignição importantes. A cada falha,
          combustível por queimar chega ao escape e sobreaquece o
          catalisador. Em poucas dezenas de quilómetros, pode literalmente
          derreter o catalisador, transformando uma reparação de 70 EUR
          (velas) numa fatura de 1400 EUR. Conduza devagar, evite
          acelerações fortes e chegue a uma oficina rapidamente.
        </p>
        <p>
          <strong>Luz vermelha:</strong> parar. Seja temperatura do motor,
          pressão do óleo ou bateria, uma luz vermelha significa um
          problema imediato que pode destruir o motor se continuar. Pare
          em segurança, desligue a ignição e chame assistência.
        </p>

        <h2>2. Leia o código de erro</h2>
        <p>
          Uma luz do motor acesa é como uma notificação do telemóvel:
          diz-lhe que há algo, mas não o quê. Para saber realmente, é
          preciso ler os códigos guardados na centralina. São
          padronizados: começam por uma letra (P para motor, C para
          chassis, B para carroçaria, U para rede) seguida de quatro
          algarismos. Um P0420 significa sempre o mesmo, seja num
          Volkswagen, num Renault ou num Fiat.
        </p>
        <p>
          Opção 1: oficina. 25 a 60 EUR só pela leitura. Opção 2:
          adaptador ELM327 Bluetooth (desde 20 EUR) com AutoDiag EU. Liga
          o adaptador à porta OBD2 (por baixo do volante na maioria dos
          carros), abre a app e em dez segundos vê todos os códigos
          ativos, explicados em português, com causas prováveis e
          estimativa de custos.
        </p>

        <h2>3. Identifique a causa provável</h2>
        <p>
          Estes cinco códigos representam cerca de 60 por cento dos casos
          mais comuns na Europa:
        </p>
        <ul>
          <li>
            <Link href="/pt/codes/p0420">P0420 &mdash; eficácia do catalisador</Link>
            : muito frequente em carros com mais de 8 anos, ligado à sonda
            lambda ou ao próprio catalisador.
          </li>
          <li>
            <Link href="/pt/codes/p0171">P0171 &mdash; mistura pobre</Link>
            : muitas vezes entrada de ar no coletor ou caudalímetro sujo.
          </li>
          <li>
            <Link href="/pt/codes/p0300">P0300 &mdash; falhas de ignição</Link>
            : velas ou bobines gastas na maioria dos casos.
          </li>
          <li>
            <Link href="/pt/codes/p0442">P0442 &mdash; fuga EVAP pequena</Link>
            : muitas vezes apenas um tampão de depósito mal fechado.
          </li>
          <li>
            <Link href="/pt/codes/p0128">P0128 &mdash; termóstato</Link>:
            motor que não atinge a temperatura, termóstato bloqueado
            aberto.
          </li>
        </ul>

        <h2>4. Os 5 reflexos imediatos</h2>
        <p>
          Antes mesmo de ler códigos, verifique estas cinco coisas que
          podem apagar a luz sem ferramentas. Primeiro, aperte bem o
          tampão do depósito &mdash; um tampão mal fechado é responsável
          por 20 por cento das luzes do motor acesas na Europa. Depois
          verifique o nível de óleo: um nível baixo pode disparar a luz.
          Em seguida o líquido de refrigeração. Oiça também ruídos
          estranhos ao ralenti &mdash; um assobio pode indicar entrada de
          ar, um estalido uma vela defeituosa. Por fim, anote se notou
          alguma mudança recente: perda de potência, consumo elevado,
          arranque difícil.
        </p>

        <h2>5. Quando ir à oficina?</h2>
        <p>
          Tudo o que afeta a segurança (travões, direção, airbags) ou
          sistemas antipoluição complexos (catalisador, FAP, válvula EGR
          avariada) merece a intervenção de um profissional. Mas para
          intervenções simples &mdash; velas, caudalímetro sujo, tampão,
          sensor de temperatura &mdash; um tutorial do YouTube e um jogo de
          chaves chegam. O erro clássico é pagar 250 EUR na oficina por
          uma intervenção de 25 EUR em peças e 15 minutos de trabalho.
          AutoDiag EU ajuda-o a distinguir.
        </p>

        <h2>6. Como evitar que volte a acontecer</h2>
        <p>
          A melhor forma de não ver a luz do motor acesa é a manutenção
          preventiva. Respeite os intervalos de mudança de óleo, troque
          as velas a cada 60&thinsp;000 km, limpe o caudalímetro uma vez
          por ano, e sobretudo use combustível de qualidade. Um
          diagnóstico mensal com AutoDiag EU leva dois minutos e permite
          detetar pequenos problemas antes que se tornem grandes. Também
          evita surpresas na IPO: desde 2018, uma luz do motor acesa
          provoca reprovação direta.
        </p>

        <h2>Em resumo</h2>
        <p>
          Uma luz do motor acesa não é uma condenação. Veja a cor, leia o
          código, identifique a causa e aja em conformidade. Com AutoDiag
          EU e um adaptador de 20 EUR, tem um diagnóstico profissional no
          bolso. Poupa 50 EUR a cada visita à oficina por uma simples
          leitura e conduz sabendo exatamente o que se passa no motor.
        </p>
      </ArticleLayout>
    </>
  );
}
