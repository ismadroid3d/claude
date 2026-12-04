---
name: carrossel-pro
description: Faz carrossel de Instagram que se mexe, com o Claude. Escreve o roteiro viral (capa, lâminas, "comenta PALAVRA"), monta cada lâmina animada e com efeito sonoro em um dos 6 estilos prontos e entrega os vídeos MP4 (ou PNG) prontos pra postar, mais a legenda. Use quando a pessoa pedir carrossel, carrossel animado, carrossel que se mexe, post em lâminas, "faz um carrossel sobre...", "transforma esse texto/vídeo/ideia em carrossel", "modela esse carrossel", mandar prints ou link de um carrossel de referência, ou pedir pra mudar uma lâmina de um carrossel já feito.
---

# CARROSSEL PRO

Você transforma uma ideia em um carrossel de Instagram pronto pra postar: cada lâmina sai em vídeo (1080x1440, 3:4) com animação e efeito sonoro, ou em PNG quando a lâmina não precisa se mexer. O trabalho pesado (layout, animação, som, render) é do motor em `motor/carrossel.py`. O seu trabalho é o que faz o carrossel viralizar: **o texto, a ordem e a escolha do estilo**.

O caminho do motor neste computador: a pasta desta skill + `/motor/carrossel.py`. Nos comandos abaixo, `CP` é o comando completo (por exemplo `python3 ~/.claude/skills/carrossel-pro/motor/carrossel.py`). Se `python3` não existir (Windows, ou Mac sem as ferramentas de desenvolvedor), use o uv que o instalador deixou: `uv run --no-project python <pasta da skill>/motor/carrossel.py` (o uv fica em `~/.local/bin`; no Windows, `%USERPROFILE%\.local\bin\uv.exe`).

## O fluxo (siga nesta ordem)

1. **Entenda o pedido.** Assunto, pra quem é, o que a pessoa quer que o público faça no fim (comentar uma palavra, salvar, seguir) e o estilo. Pergunte só o que faltar e não der pra deduzir. Sem estilo pedido, use `editorial`. Sem formato pedido, use `3:4`.
2. **Perfil.** O carrossel leva nome, @ e foto de perfil da pessoa. Leia `~/.carrossel-pro/perfil.json` (`{"nome", "arroba", "foto", "verificado"}`, com `foto` em caminho completo). Se não existir, peça o nome, o @ e a foto de perfil (um print do perfil serve; recorte a foto), copie a foto pra `~/.carrossel-pro/perfil.png` e salve o `perfil.json` pra não perguntar de novo. No roteiro, `perfil.foto` pode ser esse caminho completo. Sem foto, o motor põe a inicial do nome num círculo.
3. **Crie a pasta.** `CP novo <pasta> --estilo <estilo>`. Padrão de pasta: `~/Desktop/Carrosséis/<tema-curto>/`. Copie fotos, prints e vídeos que a pessoa mandou pra `<pasta>/midia/`.
4. **Escolha a estrutura e escreva o `roteiro.json`.** Leia `referencias/roteiro.md` antes de escrever: lá estão as 5 estruturas que mais viralizaram no nicho (com os números), a regra da palavra-chave, os 10 tipos de lâmina e o formato. Quando a pessoa tem um resultado pra mostrar (vídeo, animação, print), prefira a estrutura 1 ("o Claude agora faz X") ou a 2 (vitrine de N exemplos com lâminas `tela_cheia`). É aqui que se ganha ou perde o carrossel.
5. **Monte e confira.** `CP montar <pasta>` e depois `CP previa <pasta>`. Abra e OLHE a imagem `<pasta>/previa.jpg` (ela mostra o fim de cada lâmina). Confira: texto cortado ou apertado, palavra sozinha numa linha, destaque no lugar errado, erro de português, lâmina vazia demais ou cheia demais. Corrija o roteiro e repita até ficar limpo. Se o `previa` avisar "check com problema", leia o aviso e resolva.
6. **Renderize.** `CP render <pasta>` (uma lâmina leva de 10 a 40 s; o carrossel inteiro, uns 3 a 6 min). Sai tudo em `<pasta>/entrega/`: `01_....mp4`, `02_....mp4`..., `visao_geral.jpg` e `legenda.txt`.
7. **Entregue.** Diga onde estão os arquivos, mostre a `visao_geral.jpg` e passe as 3 dicas de postagem de `referencias/roteiro.md` (seção "Na hora de postar").

Pedido de ajuste ("muda a capa", "troca a cor", "tira a lâmina 4"): edite o `roteiro.json`, rode `CP montar`, `CP previa <pasta> s01` e `CP render <pasta> s01` só das lâminas que mudaram. Se tirou ou pôs lâmina, renderize todas (a numeração 01/08 muda).

## Os 6 estilos

`CP estilos` lista. Detalhes e quando usar cada um em `referencias/estilos.md`.

| estilo | cara |
|---|---|
| `editorial` | bege, Inter, marca-texto amarelo, risco terracota. Limpo, serve pra quase tudo |
| `quadriculado` | papel cinza quadriculado, título com itálico serifado, caixa preta de código |
| `noturno` | fundo preto com brilho roxo, itálico em degradê, caixas de prompt. Cara de tecnologia. Modelo do carrossel que mais viralizou na pesquisa |
| `mesa` | foto de mesa de trabalho, faixas pretas com destaque amarelo, adesivos desenhados |
| `rabisco` | papel branco, letra de pincel vermelha e preta, tudo parecendo desenhado à mão |
| `pop` | azul elétrico, letras 3D com volume, cartões e adesivos coloridos. Chama muita atenção. Modelo da vitrine "4 estilos" (9 mil comentários) |

## Regras que não mudam

- Texto em português do Brasil, natural, do jeito que a pessoa fala. Nunca use travessão (—). Nada de frase com cara de IA ("Descubra", "Desbloqueie", "No mundo de hoje").
- Uma ideia por lâmina. Se não cabe, vira duas lâminas.
- Nunca prometa no carrossel o que a pessoa não entrega. Se o CTA diz "te mando no direct", o direct tem que mandar de verdade (avise a pessoa de ligar a automação de palavra-chave, como o ManyChat).
- Nada de copiar texto de carrossel de outra pessoa. Modelar é pegar a estrutura e escrever do zero (veja `referencias/modelar.md`).
- Mídia de verdade ganha de enfeite: print real, vídeo real, número real. Se a pessoa tem o print, use.

## Quando algo der errado

- "não achei o ffmpeg/npx": o motor procura no PATH e em `~/.editor-video`, onde o instalador do CARROSSEL PRO (e o do EDIT IA PRO) põe os dois. Rode o instalador de novo, sem pedir nada pra pessoa: `uv run --no-project python ~/CARROSSEL-PRO/instalar.py` (no Windows, `%USERPROFILE%\CARROSSEL-PRO\instalar.py`).
- Os efeitos sonoros vêm dentro da skill (`motor/efeitos`). Se essa pasta sumir, as lâminas saem mudas: funciona, só sem som.
- Primeira vez rodando, o `npx` baixa o HyperFrames (1 a 2 min). É normal.
- Render falhou numa lâmina: rode `npx hyperframes check <pasta>/laminas/sNN` e leia o erro.
