import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticlePTCatalisadorEntupido() {
  const faq: FaqItem[] = [
    {
      q: "Qual a diferença entre catalisador entupido e ineficaz?",
      a: "Um catalisador ineficaz já não faz o seu trabalho de descontaminação: deixa passar poluentes, o que dispara o código P0420. Um catalisador entupido esta fisicamente bloqueado: a secção de passagem reduz-se, a contrapressão de escape sobe, o motor afoga. Os sintomas são totalmente diferentes: perda massiva de potência no segundo caso, nada no primeiro.",
    },
    {
      q: "Quais os sintomas típicos de um catalisador entupido?",
      a: "Perda de potência progressiva sobretudo em subida, motor que não sobe de rotação, calor anormal sob o veiculo (por vezes até derreter o tapete térmico), cheiro a ovo podre no escape (enxofre), consumo em alta e em casos extremos paragem ao ralenti. O ruído de escape pode tornar-se abafado.",
    },
    {
      q: "Pode-se desentupir um catalisador sem o trocar?",
      a: "Em alguns casos, sim. Os aditivos para catalisador (20 a 40&nbsp;EUR o frasco) funcionam se a sujidade for química e moderada. Uma passagem por oficina para regeneração térmica (100 a 250&nbsp;EUR) também pode dar certo. Mas se o monólito estiver partido ou fundido, a substituição e inevitável. Não avalizamos a substituição por um tubo vazio &mdash; e ilegal na IPO.",
    },
    {
      q: "Qual a causa mais frequente de um catalisador entupido?",
      a: "O sobreaquecimento por mistura demasiado rica prolongada. Causas a montante: injetor a gotejar, sonda lambda a montante em fim de vida, vela morta que deixa passar combustível por queimar, falta de compressão. O catalisador nunca e a causa primeira, e a vitima de outra avaria que o proprietário ignorou.",
    },
    {
      q: "Quanto custa trocar um catalisador?",
      a: "Gama ampla: 400 a 1500&nbsp;EUR para um catalisador aftermarket de qualidade correta em carro comum, 1000 a 2500&nbsp;EUR para peça de fabricante, e mais de 3000&nbsp;EUR em certas premium alemãs ou híbridas. O custo inclui peça, montagem (1 a 2 horas) e reset das aprendizagens da centralina.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="pt"
        title="Catalisador entupido: sintomas, diagnóstico e soluções"
        date="2026-04-15"
        author="AutoDiag EU"
        readingTime={10}
        category="Diagnostico"
      >
        <p>
          Um catalisador que se entope nem sempre anuncia uma luz de
          motor. As vezes o problema instala-se progressivamente:
          primeiro uma ligeira perda de binário em subida, depois um
          consumo que sobe, depois um cheiro estranho e finalmente o
          carro que recusa subir de rotação. Este artigo explica em
          detalhe como reconhecer a situação, diagnostica-lá
          corretamente e decidir entre limpeza e substituição.
        </p>

        <h2>Papel do catalisador, relembrar rápido</h2>
        <p>
          O catalisador transforma quimicamente os poluentes de escape
          (HC, CO, NOx) em gases menos nocivos (CO2, N2, H2O) graças a
          metais preciosos depositados num monólito de cerâmica ou
          metálico. Trabalha a alta temperatura (400 a 800 graus).
          Esta estrutura e frágil: um choque térmico ou uma sobrecarga
          de combustível por queimar pode fundi-lá, entupir os canais
          ou partir o monólito.
        </p>

        <h2>Catalisador entupido vs pouco eficaz</h2>
        <p>
          E preciso distingui-los. Um código{" "}
          <Link href="/pt/codes/p0420">P0420</Link> clássico sinaliza
          uma eficácia em queda: o catalisador já não depura mas a
          passagem esta livre. Veja{" "}
          
            o custo reparação catalisador P0420
          
          . Um catalisador fisicamente entupido não dispara
          forçosamente esse código &mdash; abranda o escape e cria uma
          contrapressão que afoga o motor. Dois problemas primos mas
          distintos.
        </p>

        <h2>Os sintomas do catalisador entupido</h2>
        <p>
          Sintoma 1: perda de potência em aceleração. O motor parece
          limitado, sobretudo em subida ou carga. Sintoma 2: rotação
          que plafona. O motor não sobe além de 3000 ou 4000&nbsp;rpm.
          Sintoma 3: consumo em alta sem razão. Sintoma 4: calor
          excessivo sob o piso, por vezes até fundir os tapetes.
          Sintoma 5: cheiro a ovo podre ou enxofre característico.
          Sintoma 6: ruído de escape modificado, mais abafado. Um Scan
          Sonoro deteta alias esta alteração acústica.
        </p>

        <h2>Diagnóstico profissional: medida de contrapressão</h2>
        <p>
          O teste definitivo e a medida de contrapressão. Desmonta-se
          a sonda lambda a montante e monta-se um manómetro no lugar.
          Motor ao ralenti: pressão inferior a 0,2&nbsp;bar. A
          2500&nbsp;rpm mantidas: inferior a 0,5&nbsp;bar. Acima destes
          valores, o catalisador opõe resistência anormal. Intervenção
          de oficina de 30 a 80&nbsp;EUR que resolve definitivamente o
          diagnóstico.
        </p>

        <h2>Antes de culpar o catalisador</h2>
        <p>
          Verifique sempre a montante antes de declarar o catalisador
          culpado. Uma tomada de ar cronica ou um injetor a gotejar
          pode enviar gasolina ao catalisador e mata-lo em poucos
          meses. Uma vela morta deixa passar combustível que se
          inflama no catalisador (pós-combustão). Um código{" "}
          <Link href="/pt/codes/p0300">P0300</Link> de falhas de
          ignição acompanha frequentemente estes cenários. Reparar a
          causa ANTES do catalisador e essencial.
        </p>

        <h2>Limpeza e regeneração possíveis</h2>
        <p>
          Os aditivos líquidos (Wynn&após;s, Bardahl, JLM) injetados
          no deposito fazem subir a temperatura de escape e podem
          queimar depósitos ligeiros. Funciona em sujidade moderada,
          não em monólito partido. Custo: 20 a 40&nbsp;EUR por
          tratamento, a fazer em dois ou três depósitos. A regeneração
          térmica em oficina (aquece-se o catalisador ao branco em
          ciclo controlado) custa 100 a 250&nbsp;EUR e pode recuperar
          um catalisador ligeiramente entupido.
        </p>

        <h2>FAP diesel: primo do catalisador</h2>
        <p>
          Em diesel, o filtro de partículas FAP também pode entupir,
          com sintomas muito semelhantes: perda de potência, calor,
          consumo em alta. O FAP regenera normalmente andando a
          velocidade sustentada (acima de 60&nbsp;km/h durante
          20 minutos). Uma utilização urbana exclusiva acaba por
          entupi-lo. Veja{" "}
          <Link href="/pt/blog/preparar-ipo-diesel-2026-guia">
            preparar a IPO diesel 2026
          </Link>
          .
        </p>

        <h2>Substituição: escolher a peça certa</h2>
        <p>
          Três categorias. Peça fabricante OEM: qualidade máxima,
          preço alto, garantia longa. Peça equivalente OES: fabricada
          pelo mesmo fornecedor, sem logo, 30 a 50&nbsp;% mais
          barata. Peça aftermarket: qualidade variável, escolher em
          fabricante reconhecido. Evite imperativamente as peças
          muito baratas: estão muitas vezes recicladas de
          catalisadores roubados e não tem a carga de metais preciosos
          exigida, o código P0420 regressa em meses.
        </p>

        <h2>Prevenção: questão de manutenção</h2>
        <p>
          Um catalisador bem cuidado dura 200000&nbsp;km ou mais. As
          chaves: manutenção lambda nos intervalos (troca preventiva
          por volta dos 150000&nbsp;km), qualidade das velas em
          gasolina, regulação motor correta, combustível de qualidade
          e sobretudo reparação rápida de qualquer mistura demasiado
          rica ou pobre. Veja também{" "}
          <Link href="/pt/blog/consumo-excessivo-combustivel-causas-obd2">
            consumo excessivo de combustível
          </Link>
          .
        </p>
      </ArticleLayoutV2>
    </>
  );
}
