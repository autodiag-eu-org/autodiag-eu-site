import { ArticleLayout } from "../_shared/ArticleLayout";

export function ArticlePTAutodiagVsOficina() {
  return (
    <ArticleLayout
      locale="pt"
      title="AutoDiag EU ou oficina: quem faz o quê?"
      date="2026-02-20"
      author="AutoDiag EU"
      readingTime={4}
      category="Guia prático"
    >
      <p>A luz do motor acende-se. Vai logo à oficina ou lê o código em casa? As duas coisas são úteis, mas não para o mesmo. Eis o que cada uma sabe fazer, sem prometer poupanças milagrosas.</p>
      <h2>O que pode fazer em casa</h2>
      <p>Com um adaptador ELM327 Bluetooth (cerca de 25 €) ligado à porta OBD2 e uma app como o AutoDiag EU, pode:</p>
      <ul>
        <li><strong>Ler os códigos de erro</strong> do motor e perceber o que significam</li>
        <li><strong>Seguir medições em direto</strong>: temperatura, rotações, sonda lambda, conforme o que o carro fornece</li>
        <li><strong>Ver se o carro está pronto</strong> para o controlo de emissões</li>
        <li><strong>Apagar os códigos</strong> depois de uma reparação e voltar a ler para confirmar</li>
      </ul>
      <p>É suficiente para saber se o problema é urgente e para chegar à oficina com uma informação precisa.</p>
      <h2>O que só a oficina pode fazer</h2>
      <ul>
        <li><strong>Encontrar a peça avariada.</strong> Um código descreve um sintoma, não uma peça: muitas vezes é preciso medir, desmontar ou comparar</li>
        <li><strong>Ler todas as centralinas</strong> com a ferramenta da marca (ABS, airbags, caixa), sobretudo em carros anteriores a 2008</li>
        <li><strong>Reparar em segurança</strong> os travões, a direção, os airbags e a suspensão</li>
        <li><strong>Manter a garantia</strong> do fabricante ou da reparação</li>
      </ul>
      <h2>Quanto custa?</h2>
      <p>O preço de um diagnóstico é livre e muda muito de uma oficina para outra. Pergunte antes de deixar o carro, e pergunte o que inclui: uma simples leitura dos códigos ou a procura da avaria. Algumas oficinas descontam-no na reparação.</p>
      <p>Do nosso lado, o AutoDiag EU está em beta fechada e gratuita. Para o lançamento estão previstas uma versão gratuita e uma versão Premium a 49 € por ano.</p>
      <h2>Três situações comuns</h2>
      <h3>A luz do motor está acesa, fixa</h3>
      <p>Leia o código, aponte-o e veja se volta depois de o apagar. Com um P0420, por exemplo, verifica-se primeiro a sonda lambda traseira antes de falar do catalisador: pergunte à oficina que medição justifica a substituição.</p>
      <h3>A luz pisca ou o carro perde potência</h3>
      <p>Aqui não procure poupar: levante o pé e mande verificar o carro rapidamente. Uma luz a piscar indica falhas de ignição que podem destruir o catalisador.</p>
      <h3>A inspeção aproxima-se</h3>
      <p>Leia os códigos três a quatro semanas antes. Terá tempo para reparar e para circular o suficiente para que os testes de emissões terminem.</p>
      <h2>Em resumo</h2>
      <p>Uma app não substitui um mecânico. Evita que chegue sem saber nada e ajuda a fazer as perguntas certas. Primeiro leia, depois repare.</p>
    </ArticleLayout>
  );
}
