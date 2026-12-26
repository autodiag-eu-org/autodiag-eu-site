import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticlePTRolamentoRoda() {
  const faq: FaqItem[] = [
    {
      q: "Como identificar o lado do rolamento avariado?",
      a: "Vire ligeiramente o volante para a direita em estrada livre: se o ruído diminui, e o rolamento ESQUERDO (a carga passa para a direita, que esta sã). Se o ruído aumenta, e o DIREITO. O Scan Sonoro traz objetividade, mas este teste manual ajuda a confirmar.",
    },
    {
      q: "O rolamento é motivo de reprovação na IPO?",
      a: "Sim. Uma folga excessiva do rolamento ou um ruído anormal audível no banco de rolos provoca reinspeção. O mesmo se aplica ao TUV alemão, ITV espanhol e MOT britânico.",
    },
    {
      q: "Quanto custa substituir um rolamento?",
      a: "Entre 180 e 450 euros por roda, consoante o veículo e o tipo (rolamento integrado no cubo ou separado). Em alguns modelos alemães e preciso recodificar o ABS, o que acrescenta 30 a 60 euros de mão de obra.",
    },
    {
      q: "Posso continuar a conduzir com um rolamento a zumbir?",
      a: "Algumas centenas de quilómetros sem risco imediato se o ruído for ligeiro. Além disso, o anel do rolamento aquece, a folga aumenta e, por fim, a roda pode tomar um ângulo anormal. A esse ponto, o acidente e possível.",
    },
    {
      q: "O scan deteta um rolamento que começa a falhar?",
      a: "Sim, e até o seu ponto forte. Um rolamento incipiente produz um zumbido fraco entre 200-400 Hz que o ouvido humano, sentado num habitáculo ruidoso, não nota. O SVM isola-o entre as 138 características.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="pt"
        title="Ruído de rolamento de roda: detetar o desgaste antes da IPO"
        date="2026-04-12"
        author="AutoDiag EU"
        readingTime={9}
        category="Prevenção"
      >
        <p>
          O rolamento de roda e uma das peças mais traiçoeiras de um
          carro. Começa a fatigar-se perto dos 90&nbsp;000 km, dá um
          primeiro sinal audível por volta dos 110&nbsp;000 km e continua
          a rolar até aos 150&nbsp;000 km antes de se tornar realmente
          perigoso. O problema é que, durante todo esse tempo, o condutor
          habitua-se ao som. Um ano depois, tornou-se o &laquo;ruído
          normal&raquo; do carro dele. O Scan Sonoro, por seu lado, nunca
          esquece o ruído de referência.
        </p>

        <h2>Física do rolamento fatigado</h2>
        <p>
          Um rolamento de esferas ou de rolos em bom estado gira em
          silêncio quase total. Aquilo a que chamamos &laquo;zumbido&raquo;
          aparece quando as superfícies de contacto começam a marcar: a
          massa lubrificante degrada-se, as pistas internas apresentam
          micro-descamações e cada rotação gera um choque acústico
          modulado pela velocidade. A frequência fundamental situa-se
          entre 100 e 300 Hz a 80 km/h, com harmónicos até 2 kHz. E nesta
          zona que o SVM e mais preciso.
        </p>

        <h2>A assinatura que denuncia</h2>
        <p>
          Três características identificam um rolamento com certeza: o
          ruído aumenta com a velocidade (proporcional), modula com a
          carga lateral (curva ligeira) e desaparece quando alivia
          ligeiramente a roda ao desacelerar. Se as três estiverem
          presentes, e um rolamento com 90&nbsp;% de certeza. O Scan
          Sonoro integra estas dependências nas suas 138 características:
          não olha apenas o espetro no instante T, mas também como evolui
          ao longo dos trinta segundos de gravação.
        </p>

        <h2>A importância para a IPO</h2>
        <p>
          Os pontos de verificação de suspensão e trem rodante são cada
          vez mais rigorosos. Uma folga de rolamento medida com
          comparador provoca um defeito maior com reinspeção obrigatória.
          A mesma lógica aplica-se ao TUV alemão, ao MFK suíço e a ITV
          espanhola. Detetar o rolamento duas semanas antes da inspeção
          permite reparar sem pressão e passar a primeira.
        </p>

        <h2>O efeito em cascata do rolamento negligenciado</h2>
        <p>
          Um rolamento que se solta não é só uma peça a trocar. E o calor
          que sobe no cubo, o sensor ABS integrado que queima (150 euros
          adicionais), o disco de travão que aquece assimetricamente e
          empena (mais 150 euros), e em casos extremos a manga de eixo
          que sobreaquece e ganha folga por sua vez (450 euros). Um
          rolamento de 220 euros detetado a tempo torna-se uma fatura de
          970 euros se deixar correr seis meses.
        </p>

        <h2>Protocolo de scan do rolamento</h2>
        <p>
          Para uma deteção fiável e preciso rodar. Um scan parado quase
          não capta a assinatura. O bom protocolo: trinta segundos em
          estrada plana a velocidade estável entre 70 e 90 km/h, com duas
          ligeiras mudanças de faixa para testar a modulação por carga
          lateral. Evite estradas muito esburacadas que afogam a
          assinatura nos ruídos de suspensão. O SVM dará uma confiança
          &laquo;rolamento&raquo; entre 0 e 100&nbsp;%. Acima de 60&nbsp;%,
          já sabe que lado verificar em prioridade.
        </p>

        <h2>O que a adaptação auditiva lhe esconde</h2>
        <p>
          Repito esta ideia porque é central: o seu cérebro adapta a
          perceção aos ruídos recorrentes. Um rolamento que começa a
          zumbir a 70 km/h, ouve-o no primeiro dia, esquece-o na segunda
          semana e já não o nota ao fim de um mês. A IA, por sua vez,
          compara objetivamente cada scan ao anterior. Se a confiança
          rolamento passou de 20&nbsp;% para 55&nbsp;% em dois meses, e
          preciso reagir mesmo que o seu ouvido diga &laquo;esta tudo
          bem&raquo;.
        </p>

        <h2>Para ir mais longe</h2>
        <p>
          Leia também{" "}
          <Link href="/pt/blog/controle-preventif-son-eviter-facture-cascade">
            o scan preventivo antes da IPO
          </Link>{" "}
          e{" "}
          <Link href="/pt/blog/usure-invisible-composant-fatigue-endommage-autre">
            como uma peça fatigada danifica outras
          </Link>
          . Se um código{" "}
          <Link href="/pt/codes/p0011">P0011</Link>{" "}
          ou um problema de ABS surgir ao mesmo tempo, e possivelmente o
          sensor de velocidade da roda perturbado pela folga do
          rolamento. O OBD2 sozinho não dirá qual dos dois e a causa
          raiz.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
