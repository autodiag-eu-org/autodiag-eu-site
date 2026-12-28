import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticlePT2_BateriaCarroFracaSinais() {
  const faq: FaqItem[] = [
    { q: "Que tensão tem uma bateria em bom estado?", a: "Depois de várias horas em repouso, cerca de 12,6 volts ou mais. Com 12,4 está a cerca de três quartos e com 12,2 a metade, mais ou menos. São valores para as baterias de chumbo de 12 volts habituais." },
    { q: "Quanto tempo dura uma bateria?", a: "Depende do clima, dos trajetos curtos e do equipamento. A partir do quarto ou quinto ano, convém fazer um teste antes do inverno; em muitas oficinas são poucos minutos." },
    { q: "Posso pôr uma bateria normal em vez de uma AGM?", a: "Não. Se o carro traz de origem uma AGM ou uma EFB, precisa do mesmo tipo. Uma normal não aguenta muito tempo as cargas e descargas do Start-Stop." },
    { q: "Porque é preciso registar a bateria nova?", a: "Muitos carros modernos adaptam a carga à idade e ao tamanho da bateria. Têm de saber que há uma nova. O manual ou a oficina dizem se é o caso do seu modelo." },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="pt"
        title={"Bateria do carro fraca: sinais e como medir"}
        date="2026-12-29"
        author="AutoDiag EU"
        readingTime={3}
        category={"Diagnóstico"}
      >
        <p>{"Uma bateria raramente falha sem avisar. O normal é o arranque ficar mais lento ao longo de semanas. Se a medir nessa altura, não fica parado no primeiro dia de frio."}</p>
        <h2>{"Os sinais mais frequentes"}</h2>
        <ul>
          <li>{"O motor de arranque roda mais devagar, sobretudo de manhã e com frio."}</li>
          <li>{"O Start-Stop já não desliga o motor."}</li>
          <li>{"O relógio ou as estações de rádio ficaram desacertados."}</li>
          <li>{"Várias luzes acendem e apagam logo depois do arranque."}</li>
          <li>{"Só se ouve um clique ao tentar ligar."}</li>
        </ul>
        <p>{"O Start-Stop também se desativa por outros motivos, como o frio ou o ar condicionado. Só se faltar sempre é que se deve desconfiar da bateria."}</p>
        <h2>{"Medir em casa"}</h2>
        <p>{"Precisa de um multímetro simples."}</p>
        <ul>
          <li><strong>{"Em repouso:"}</strong>{" deixe o carro parado algumas horas e meça nos bornes. Cerca de 12,6 volts está bem."}</li>
          <li><strong>{"Ao arrancar:"}</strong>{" a tensão pode cair por instantes. Se baixar claramente dos 10 volts, a bateria está fraca ou descarregada."}</li>
          <li><strong>{"Com o motor a trabalhar:"}</strong>{" costuma haver entre 13,5 e 14,8 volts. Os carros modernos regulam-na e por vezes mostram menos. Se ficar sempre abaixo de 13, mande verificar o alternador."}</li>
        </ul>
        <h2>{"Bateria ou alternador?"}</h2>
        <p>{"Se o símbolo vermelho da bateria acender em andamento, o alternador não está a carregar. Desligue o que não precisa e vá direto à oficina. Se ao mesmo tempo a direção ficar pesada ou a temperatura subir, pare logo: a correia auxiliar pode ter-se partido."}</p>
        <h2>{"Porque os trajetos curtos fazem mal"}</h2>
        <p>{"Arrancar gasta energia, e em poucos quilómetros ela não se recupera. Ajuda um trajeto longo por semana ou um carregador de manutenção."}</p>
        <h2>{"Ligar com cabos em segurança"}</h2>
        <ul>
          <li>{"Cabo vermelho: primeiro ao positivo da bateria descarregada e depois ao positivo da carregada."}</li>
          <li>{"Cabo preto: ao negativo da bateria carregada e a outra ponta a um metal nu no motor do carro parado."}</li>
          <li>{"Nada de faíscas nem chamas por perto: as baterias podem libertar gás explosivo."}</li>
          <li>{"Nunca ligue com cabos nem carregue uma bateria congelada ou danificada."}</li>
        </ul>
        <p>{"Os híbridos e os elétricos têm regras próprias. Leia primeiro o manual."}</p>
        <h2>{"Ao trocar"}</h2>
        <p>{"Mesmo tipo, mesmo tamanho, capacidade e corrente de arranque adequadas. A loja fica com a velha. Se depois ficar alguma luz acesa, leia os "}<Link href="/pt/blog/como-ler-codigos-erro-obd2">{"códigos de erro"}</Link>{"."}</p>
      </ArticleLayoutV2>
    </>
  );
}
