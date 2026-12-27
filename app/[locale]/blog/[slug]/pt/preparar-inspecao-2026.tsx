import Link from "next/link";
import { ArticleLayout } from "../_shared/ArticleLayout";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticlePTPrepararInspecao2026() {
  const faq: FaqItem[] = [
    {
      q: "De quanto em quanto tempo tenho de fazer a IPO em Portugal?",
      a: "Carros novos fazem a primeira IPO aos 4 anos. Depois a cada 2 anos até aos 8 anos, e anualmente a partir dos 8 anos. Veículos comerciais e táxis têm intervalos mais curtos. O prazo está indicado no último certificado de inspeção.",
    },
    {
      q: "Quanto custa a IPO em Portugal em 2026?",
      a: "A tarifa básica para ligeiros custa entre 30 e 40 EUR em 2026. Uma reinspeção nos 30 dias seguintes custa entre 10 e 20 EUR. Centros no norte costumam ser mais baratos que em Lisboa.",
    },
    {
      q: "O que acontece se a luz do motor estiver acesa na IPO?",
      a: "Desde 2018, uma luz MIL (avaria do motor) acesa é causa de reprovação direta. O inspetor lê também os códigos guardados. Apagar os códigos mesmo antes não funciona: os monitores de prontidão ficam incompletos e o inspetor deteta.",
    },
    {
      q: "Quanto tempo tenho para a reinspeção?",
      a: "Tem 30 dias para reapresentar o veículo após uma reprovação. Ultrapassado esse prazo, é preciso fazer uma IPO completa nova à tarifa cheia. Com reprovação grave só pode circular para ir à oficina ou à IPO.",
    },
    {
      q: "Pode o AutoDiag EU substituir a IPO oficial?",
      a: "Não, a IPO tem de ser feita num centro autorizado IMT. O AutoDiag EU é uma ferramenta de preparação: leitura de códigos, dados em tempo real, ouvir se há ruídos estranhos. Assim evita surpresas desagradáveis no centro de inspeções.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayout
        locale="pt"
        title="Preparar a inspeção 2026: guia completo"
        date="2026-04-10"
        author="AutoDiag EU"
        readingTime={10}
        category="Guia IPO"
      >
        <p>
          A cada 1 ou 2 anos chega o momento da IPO &mdash; a inspeção
          periódica obrigatória. Em Portugal, cerca de 18 por cento dos
          veículos são reprovados na primeira tentativa. A boa notícia:
          metade dessas reprovações poderia ser evitada com uma
          preparação estruturada. Aqui está a checklist atualizada para
          2026, adaptada aos pontos críticos nos centros portugueses.
        </p>

        <h2>A IPO em Portugal em 2026</h2>
        <p>
          A IPO é regulada pelo IMT e realizada em centros credenciados.
          As tarifas básicas para veículos ligeiros rondam 30 a 40 EUR em
          2026. Os defeitos são classificados em tipo 1 (menores), tipo 2
          (graves, reinspeção em 30 dias) e tipo 3 (muito graves,
          proibição de circulação). As principais causas de reprovação em
          Portugal são a iluminação, os gases de escape e os travões.
        </p>

        <h2>Passo 1: Pré-diagnóstico OBD &mdash; o teste mais importante</h2>
        <p>
          Quatro semanas antes do agendamento: ligue um adaptador ELM327
          à porta OBD2 e inicie o AutoDiag EU. Verifique três coisas:
          códigos de erro ativos, monitores de prontidão (readiness) e
          valores das sondas lambda. Qualquer código deve ser resolvido
          ANTES do teste &mdash; não apenas apagado. Candidatos
          frequentes:{" "}
          <Link href="/pt/codes/p0420">P0420</Link>,{" "}
          <Link href="/pt/codes/p0171">P0171</Link> e{" "}
          <Link href="/pt/codes/p0128">P0128</Link>. Se apagar um código,
          conduza pelo menos 200 km para que os monitores voltem a estar
          &laquo;prontos&raquo;.
        </p>

        <h2>Passo 2: Gases de escape e filtro de partículas diesel</h2>
        <p>
          Em 2026, o controlo de emissões diesel ficou mais rigoroso em
          Portugal. Um filtro de partículas saturado provoca quase sempre
          reprovação. Antes do teste: 30 minutos de autoestrada a 2500-
          3000 rpm para forçar uma regeneração. Com o AutoDiag EU pode
          ler em tempo real a percentagem de fuligem no DPF. Se
          ultrapassar 70 por cento, tem de agir. Gasolina: aquecer o
          catalisador durante pelo menos 20 minutos antes da inspeção.
        </p>

        <h2>Passo 3: Travões, direção e suspensão</h2>
        <p>
          Após a iluminação, travões e suspensão são as causas mais
          frequentes de reprovação. O banco de rolos mede a eficácia de
          travagem (mínimo 50 por cento para o travão de serviço).
          Verifique: pastilhas (indicador de desgaste), discos (sulcos
          visíveis), líquido dos travões (DOT4 a cada 2 anos). Na
          suspensão: rótulas gastas, bielas danificadas, amortecedores
          com fugas. Preços 2026 Portugal: pastilhas 70 a 130 EUR por
          eixo, amortecedores 140 a 320 EUR o par.
        </p>

        <h2>Passo 4: Iluminação e visibilidade</h2>
        <p>
          Causa número 1 de reprovações em Portugal (cerca de 23 por
          cento). Verifique cada luz: médios, máximos, presença,
          travagem, piscas, marcha-atrás, nevoeiro, matrícula. A regulação
          dos faróis é crítica. Com xénon ou LED, o corretor automático
          tem de funcionar. Limpa-para-brisas em bom estado, fissuras no
          para-brisas maiores que 10 mm na zona do condutor = reprovação.
        </p>

        <h2>Passo 5: Pneus e carroçaria</h2>
        <p>
          Profundidade mínima legal 1,6 mm, mas os inspetores preferem ver
          2 mm. Desgaste desigual indica problemas de direção ou
          amortecimento. Deformações ou cortes na parede lateral =
          reprovação direta. Na carroçaria, a corrosão em elementos
          estruturais (longarinas, bases do chassis) é perigosa sobretudo
          em veículos com mais de 10 anos.
        </p>

        <h2>Passo 6: Calendário ideal de preparação</h2>
        <ul>
          <li>
            <strong>4 semanas antes:</strong> scan OBD com AutoDiag EU,
            pesquisa das causas dos códigos, ouvir se há ruídos estranhos.
          </li>
          <li>
            <strong>3 semanas antes:</strong> reparações na oficina.
          </li>
          <li>
            <strong>2 semanas antes:</strong> iluminação, limpa-para-brisas, profundidade dos pneus.
          </li>
          <li>
            <strong>1 semana antes:</strong> níveis (travões, líquido de
            refrigeração, lava-para-brisas, óleo). Segundo scan OBD para
            confirmar.
          </li>
          <li>
            <strong>No dia do agendamento:</strong> 30 minutos de
            autoestrada, veículo limpo, documentos do carro e último
            relatório de IPO.
          </li>
        </ul>

        <h2>Conclusão</h2>
        <p>
          A IPO não precisa de ser uma fonte de stress. Começando 4
          semanas antes com um scan OBD, resolvendo os códigos mais
          comuns, forçando a regeneração do DPF e verificando a
          iluminação, passa a IPO 2026 à primeira. O AutoDiag EU é a sua
          ferramenta gratuita de preparação &mdash; não substitui a IPO,
          mas é a melhor forma de evitar reinspeções dispendiosas.
        </p>
      </ArticleLayout>
    </>
  );
}
