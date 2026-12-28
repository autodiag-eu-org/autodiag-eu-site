import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticlePT2_VerificacaoVisualCarro5Pontos() {
  const faq: FaqItem[] = [
    { q: "Com que frequência devo verificar assim o carro?", a: "Para a maioria basta uma vez por mês. Faça-a também antes de uma viagem longa e antes da inspeção." },
    { q: "Preciso de ferramentas?", a: "Não. Uma lanterna, um pano e um manómetro chegam. Um medidor de piso, que custa poucos euros, dá jeito." },
    { q: "Substitui a revisão?", a: "Não. Só vê o que está à vista. Travões, suspensão e motor vão à oficina conforme o plano do fabricante." },
    { q: "O que não pode esperar?", a: "Líquido dos travões debaixo do carro, um pedal do travão mole, cheiro a combustível, um alto num pneu ou uma luz vermelha. Nesses casos, não continue a circular." },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="pt"
        title={"Verificação visual em cinco pontos: dez minutos por mês"}
        date="2026-12-29"
        author="AutoDiag EU"
        readingTime={3}
        category={"Prevenção"}
      >
        <p>{"Faça a volta sempre pela mesma ordem, com luz do dia, em piso plano e com o motor frio. Assim não se esquece de nada e nota as mudanças."}</p>
        <h2>{"1. O chão debaixo do carro"}</h2>
        <p>{"Veja onde o carro passou a noite. Há uma mancha nova? Repare na cor e no local. O que pode ser: "}<Link href="/pt/blog/mancha-debaixo-do-carro">{"mancha debaixo do carro"}</Link>{"."}</p>
        <h2>{"2. Os pneus"}</h2>
        <p>{"Meça a pressão a frio, veja o piso por dentro e por fora e procure altos e cortes nos flancos. Um desgaste desigual tem sempre um motivo: "}<Link href="/pt/blog/desgaste-pneus-causas">{"perceber o desgaste"}</Link>{"."}</p>
        <h2>{"3. Os travões"}</h2>
        <p>{"Ilumine através da jante: a pastilha é a camada entre o suporte metálico e o disco. Se tiver menos de cerca de três milímetros ou se vir sulcos fundos no disco, marque oficina. Alguma ferrugem depois da chuva é normal. Mais: "}<Link href="/pt/blog/desgaste-pastilhas-discos-travao">{"pastilhas e discos"}</Link>{"."}</p>
        <h2>{"4. O motor"}</h2>
        <ul>
          <li><strong>{"Óleo:"}</strong>{" entre mínimo e máximo na vareta."}</li>
          <li><strong>{"Líquido de refrigeração:"}</strong>{" entre as marcas do depósito. Nunca o abra a quente."}</li>
          <li><strong>{"Líquido dos travões:"}</strong>{" se desce, as pastilhas estão gastas ou há uma fuga. Não acrescente sem mais: mande verificar."}</li>
          <li><strong>{"Água do limpa-vidros:"}</strong>{" no inverno, com anticongelante."}</li>
          <li><strong>{"Correias e mangueiras:"}</strong>{" fissuras, fios soltos, zonas húmidas."}</li>
        </ul>
        <p>{"Afaste os dedos e a roupa da ventoinha: pode ligar-se com o motor desligado."}</p>
        <h2>{"5. Luzes e visibilidade"}</h2>
        <p>{"Ligue médios, máximos, piscas, travagem, marcha-atrás, nevoeiro traseiro e matrícula. Se estiver sozinho, veja as de travagem recuando até perto de uma parede. Veja também as escovas e os impactos no para-brisas."}</p>
        <h2>{"Para terminar: as luzes avisadoras"}</h2>
        <p>{"Ligue a ignição: acendem todas por instantes. Ligue o motor: todas devem apagar-se. Se alguma ficar acesa, leia os "}<Link href="/pt/blog/ler-codigos-obd2-com-telemovel">{"códigos de erro"}</Link>{" e procure a causa."}</p>
        <h2>{"Anote o resultado"}</h2>
        <p>{"Data, quilómetros e o que lhe chamou a atenção. Ao fim de três meses vê o que muda."}</p>
      </ArticleLayoutV2>
    </>
  );
}
