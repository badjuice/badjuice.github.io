# Changelog: página PCFR Cabo Verde

Página de vista única com a Tabela Única de Remuneração (TUR) e os requisitos de progressão do PCFR.
Publicada em https://badjuice.github.io/pcfr/.

## 1.7.3 (2026-12-21)
- O link para o Excel no cartão de créditos diz agora "Descarregar folha de cálculo".

## 1.7.2 (2026-12-21)
- Soltar uma célula fixa já não a faz desaparecer e reaparecer. A causa era a animação de entrada da página: ao perder o brilho de célula fixa, a célula voltava a essa animação, que recomeçava com a célula invisível. Agora a animação de entrada só corre ao abrir a página.

## 1.7.1 (2026-12-21)
- Soltar uma dica fixa clicando na mesma célula já não a faz reaparecer: a célula encolhe ao soltar e o cursor caía no espaço entre células, o que reativava o hover. Agora a célula só volta a mostrar a dica depois de o rato ir para outra célula ou sair da tabela.

## 1.7.0 (2026-12-21)
- Créditos ("Feito por badjuice", com link para o perfil GitHub) passam do rodapé para um cartão próprio, no fim da coluna lateral.
- Número de versão e data no mesmo cartão; `<meta name="version">` no cabeçalho.
- Este CHANGELOG.

## 1.6.3 (2026-12-21)
- Clicar numa célula volta a fixar a dica; fecha ao clicar na mesma célula ou fora da tabela, e muda ao clicar noutra célula.
- A dica fixa deixa passar os cliques, para se poder clicar nas células que ficam por baixo dela.
- Texto da dica fixa: "Clique na célula ou fora da tabela para fechar".

## 1.6.2 (2026-12-21)
- Triângulos das categorias sem branco: azul (Júnior), carmim (Sénior), roxo-escuro (Especialista).

## 1.6.1 (2026-12-21)
- Triângulos com cores mais distintas e contorno fino escuro.
- Legenda J/S/E numa só linha em ecrãs estreitos.

## 1.6.0 (2026-12-21)
- A dica desaparece ao passar o rato fora das células (com 90 ms de tolerância entre células).
- Destaque do GEF (nome da linha) e do nível (cabeçalho da coluna) da célula ativa.
- Odómetro alinhado em píxeis inteiros; sem zeros à esquerda ao abrir.
- Triângulo colorido no canto das células Júnior, Sénior e Especialista, também na legenda.
- Créditos com link para o GitHub; link para o Excel quando servida em github.io.
- Layout compacto até 1280 px de largura (os valores deixam de ficar cortados).
- Página e ícone de ambiente de trabalho no site badjuice.github.io.

## 1.5.0 (2026-12-21)
- Odómetro no valor da dica e nos números do título.
- Animação ao entrar e sair o rato de uma célula; linha e coluna em destaque e restantes células escurecidas.
- A dica desliza entre células e o conteúdo entra com um fade.

## 1.4.0 (2026-12-21)
- Animações subtis: entrada da grelha em onda, barras de incremento a crescer, cartões a subir, brilho na célula fixa.
- Tudo desligado com "reduzir movimento".

## 1.3.1 (2026-12-21)
- No PC, um clique também abre e fecha a dica.

## 1.3.0 (2026-12-21)
- Num ecrã tátil, um toque fixa a dica e outro toque fecha-a; Escape fecha.

## 1.2.1 (2026-12-21)
- A dica remete para o cartão «Artigo 35.º» sem dizer "ao lado", que falhava quando o cartão está por baixo.

## 1.2.0 (2026-12-21)
- Cartão com o artigo 35.º do Decreto-Lei n.º 4/2024 (requisitos da evolução vertical).
- "DL" escrito por extenso ("Decreto-Lei") em toda a página.

## 1.1.0 (2026-12-21)
- Siglas por extenso no subtítulo e linha de siglas no rodapé (PCFR, TUR, GEF, CDD, CVE, J/S/E).

## 1.0.0 (2026-12-21)
- Primeira versão: mapa de calor 10 GEF × 10 níveis com os valores do DL 25/2025, incrementos por GEF e dica com requisitos de progressão horizontal e vertical.
