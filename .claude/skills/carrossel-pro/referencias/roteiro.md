# Como escrever o roteiro.json

O roteiro é o carrossel inteiro em texto. O motor cuida do visual; você cuida do que faz a pessoa parar, arrastar até o fim, salvar e mandar pra alguém.

## O que o Instagram premia (2025-2026)

- O chefe do Instagram (Adam Mosseri, jan/2025) disse que os sinais que mais pesam são **tempo vendo, curtidas e envios**. Envio (mandar no direct) pesa ainda mais pra levar o post a quem não te segue.
- Carrossel ganha uma **segunda chance**: quem viu a capa e não arrastou pode ver o post de novo mais tarde. Por isso a lâmina 2 também precisa prender.
- Carrossel com **música** (posta na hora de publicar, no próprio Instagram) fica elegível pra aba Reels.
- Até **20 lâminas**. O formato **3:4 (1080x1440)** é o nativo e a grade do perfil corta tudo em 3:4.
- Pedir comentário com palavra-chave triplica os comentários (estudo Metricool 2026, 24 milhões de posts). Hashtag derrubou as visualizações em 32% no mesmo estudo: não use.

## As 10 regras do carrossel que espalha

1. **A capa para o dedo em 1 segundo.** Promessa concreta, número, contraste ou o "antes e depois" do resultado. Nada de título genérico ("Dicas de...").
2. **A capa tem no máximo 12 palavras.** Use `~riscado~` pra matar o jeito velho ("Apaga o ~Canva~") e `*destaque*` em no máximo 1 a 3 palavras.
3. **A lâmina 2 é uma segunda capa.** Reforça a promessa por outro ângulo e se sustenta sozinha (é ela que aparece na "segunda chance").
4. **Uma ideia por lâmina.** Título curto (até 12 palavras) e, se precisar, um texto de apoio de até 2 frases curtas.
5. **De 7 a 10 lâminas** é o padrão. Menos que 6 parece raso; mais que 12 só se cada lâmina for muito boa.
6. **Dê um motivo pra salvar e mandar:** um passo a passo, uma lista, um prompt pronto, um antes e depois. Algo que a pessoa vai querer usar depois ou mostrar pra alguém.
7. **Prova de verdade ganha de enfeite.** Print real, vídeo real, número real, conversa real. Se a pessoa tem, use no tipo `midia` ou `antes_depois`.
8. **Ritmo.** Alterne os tipos: depois de um `texto`, venha uma `lista`, um `prompt` ou um `antes_depois`. Três lâminas de texto seguidas cansam.
9. **CTA honesto no fim:** "Comenta PALAVRA que eu te mando ... no direct", seguindo a regra da palavra-chave (seção abaixo). O direct tem que entregar de verdade (automação ligada). Não peça pra seguir nem curtir pra receber.
10. **Português de gente.** Frase curta, do jeito que a pessoa fala. Sem travessão (—), sem "Descubra", "Desbloqueie", "Transforme", sem emoji enfeitando título.

## A regra da palavra-chave

Nos carrosséis que mais explodiram no nicho de IA (pesquisa de out/2026), a palavra certa deu de 2 a 3 vezes mais comentários que curtidas. A palavra errada quase não gerou comentário.

- **Ligada ao assunto do carrossel.** Carrossel de edição pede EDIT; de motion, MOTION; de animação, ANIMA; de carrossel, CARROSSEL. A pessoa tem que entender o que vai receber só pela palavra.
- **Entrega algo concreto e imediato:** os prompts que aparecem no carrossel, o guia, o pack, o arquivo, o passo a passo completo. Diga no texto do CTA o que é ("que eu te mando os 3 pedidos prontos no direct").
- **Curta e fácil de digitar:** uma palavra, até 10 letras, sem acento e sem espaço (o celular corrige "edição" e a automação perde).
- **Nunca genérica:** NEWS, LINK, EU, QUERO, SIM, ou nome de pessoa (KIARA, FIDEL) renderam pouco. Newsletter como recompensa também.
- **Uma palavra por carrossel**, a mesma na legenda e na última lâmina. Lembre a pessoa de cadastrar variações na automação (maiúscula, minúscula, com acento).

## As estruturas que mais viralizaram (com os números)

Medido em interações (curtidas + comentários) a cada mil seguidores, em carrosséis do nicho de IA, edição e criadores de 2025-2026. Use a estrutura, nunca o texto de quem fez.

### 1. "O Claude agora faz X" (novidade + resultado), a campeã
Referência: carrossel do @zeeuiux "Claude is the new video editor": 4.781 curtidas e 15.934 comentários com 72 mil seguidores (287 por mil).
- **capa** com `midia`: o resultado já rodando (o vídeo pronto) e o título da novidade: "O Claude agora é *editor de vídeo*."
- **tela_cheia** ou **antes_depois**: o resultado inteiro, sem explicação antes.
- **lista** "Peça em N passos": os passos em uma lâmina.
- um **prompt** por passo (ou os mais importantes), com `rotulo` "Passo 1 de 5".
- **chat** mostrando um ajuste ("Não gostou? Fala com ele.").
- **prompt** "Antes de começar, cola isso" (o prompt de partida).
- **cta** com a palavra que entrega os prompts.

### 2. Vitrine de N exemplos
Referência: carrosséis da @ggraphicsstudio "4 estilos de animação" (9 mil comentários), "6 efeitos virais" (6,9 mil) e "efeitos no Seedance" (3,9 mil).
- **capa**: "N estilos/efeitos/vídeos que o Claude faz" com uma prévia em `midia`.
- uma **tela_cheia** por exemplo, com `rotulo` "Estilo 1 de 4" e um título curto que dá nome ao exemplo. Exemplo em vídeo, com `som_video` se o som faz parte.
- opcional: um **prompt** mostrando o pedido de um dos exemplos.
- **cta** com `titulo` "Qual foi o seu favorito?" (a pergunta puxa comentário) e a palavra que entrega o guia ou os prompts de todos.

### 3. Passo a passo do bastidor
Referência: @gannon.meyer (8 a 9 por mil) e @thaleslaray (10 por mil).
- **capa** com a promessa ("o Claude fez todos os motions do meu Reels") → **lista** "são 3 passos" → um **texto** ou **midia** por passo (print ou gravação de tela real) → **antes_depois** → **cta**.

### 4. História com data ou opinião sobre uma novidade (alcance)
Referência: carrossel fixado do @brunopicinini sobre o que ele buscou no Google em 2010 (15 a 120 vezes as curtidas dos posts de conselho dele) e o @hyeser opinando sobre a atualização do Instagram (175 comentários sem pedir palavra).
- **capa** com a data ou a novidade → 4 a 6 **texto** contando ou argumentando → última lâmina com uma pergunta que divide opiniões. Aqui o CTA pode ser só a pergunta, sem palavra.

### 5. Lista ou glossário pra salvar
Referência: infográficos de IA no LinkedIn (Ruben Hassid, Brij Pandey): 7 a 13 curtidas por mil, poucos comentários.
- Ganha curtida e salvamento, não comentário. Use **lista** e **texto** com muita informação útil, `"parada": true` nas lâminas que não precisam se mexer, e feche pedindo pra salvar.

## O arquivo

```json
{
  "estilo": "editorial",
  "formato": "3:4",
  "ia": "claude",
  "tema": "Inteligência Artificial",
  "som": true,
  "perfil": {"nome": "Ana Souza", "arroba": "anasouza", "foto": "midia/perfil.jpg", "verificado": false},
  "laminas": [ ... ],
  "legenda": "Texto da legenda do post. Termina com a pergunta ou o CTA."
}
```

- `estilo`: `editorial`, `quadriculado`, `noturno`, `mesa`, `rabisco` ou `pop`.
- `formato`: `3:4` (1080x1440, padrão) ou `4:5` (1080x1350).
- `ia`: `claude` ou `chatgpt` (muda o nome e o ícone nas janelas de prompt e chat).
- `tema`: aparece no cabeçalho de alguns estilos (duas palavras ficam melhor).
- `som`: `false` deixa todas as lâminas mudas.
- Caminhos de mídia são relativos à pasta do carrossel (ponha tudo em `midia/`).

### Marcação dentro dos textos

- `*palavra*` destaque do estilo (marca-texto, itálico, fita...). Use pouco: 1 a 3 palavras por lâmina.
- `~palavra~` riscado que se desenha.
- `**palavra**` negrito (dentro de `texto`).
- `\n` quebra de linha no título. `\n\n` separa parágrafos no `texto`.

### Campos que toda lâmina aceita

- `rotulo`: linha pequena em cima do título ("Passo 1", "O erro", "Resultado").
- `duracao`: força a duração em segundos (o motor calcula sozinho).
- `parada`: `true` sai em PNG em vez de vídeo.
- `topo`: `true` alinha o conteúdo em cima em vez de centralizar.
- `nome`: nome do arquivo de saída (sem número).

## Os 10 tipos de lâmina

**capa**: `titulo` (até 12 palavras), `sub` (opcional, até 10 palavras), `midia` (opcional, foto ou vídeo em cima do título).
```json
{"tipo": "capa", "titulo": "Apaga o ~Canva~.\nAgora quem faz os meus carrosséis é o *Claude*.", "sub": "E esse aqui se mexe. Arrasta."}
```

**texto**: `titulo`, `texto` (1 a 3 parágrafos curtos), `midia` (opcional, entra embaixo).
```json
{"tipo": "texto", "rotulo": "O que mudou", "titulo": "Você escreve a ideia.\nEle *monta e anima*.", "texto": "Cada lâmina sai em vídeo.\n\nSem mexer em **keyframe**."}
```

**lista**: `titulo`, `itens` (3 a 6, até 6 palavras cada), `marcador` (`check`, `numero` ou `ponto`), `texto` (opcional, embaixo). Cada item entra com som.
```json
{"tipo": "lista", "titulo": "Numa mensagem só, *ele*:", "itens": ["Escreve o gancho", "Divide em lâminas", "Anima cada uma"], "marcador": "check"}
```

**prompt**: janela da IA com o pedido sendo digitado. `titulo`, `prompt` (até ~300 caracteres), `modelo` (texto pequeno, ex. "Opus 5.5"), `anexo` (opcional, nome de arquivo anexado), `resposta` (opcional, linha verde que aparece depois de enviar), `texto` (opcional).
```json
{"tipo": "prompt", "rotulo": "Passo 1", "titulo": "Você pede *assim*:", "prompt": "Faz um carrossel de 8 lâminas sobre...", "modelo": "Opus 5.5", "resposta": "Pronto. 8 lâminas na pasta entrega."}
```

**chat**: conversa com a IA. `titulo`, `mensagens` (2 a 4; `de`: `eu` ou `ia`; `texto` curto). A IA aparece com "digitando..." antes.
```json
{"tipo": "chat", "titulo": "Não gostou? *Fala com ele.*", "mensagens": [{"de": "eu", "texto": "Deixa a capa mais curta."}, {"de": "ia", "texto": "Feito. Capa com 6 palavras."}]}
```

**antes_depois**: duas mídias lado a lado. `titulo`, `antes`, `depois` (foto ou vídeo), `rotulos` (padrão `["Antes", "Depois"]`), `proporcao` (formato das mídias, ex. `"9/16"`, `"4/5"`, `"1/1"`; padrão `9/15`), `de` e `para` (opcional: número riscado e número novo, ex. `"3:27"` e `"0:50"`). Com vídeo, a lâmina dura o tempo do vídeo (até 15 s).

**midia**: uma foto ou vídeo grande (print, gravação de tela, resultado). `titulo`, `midia`, `texto` (opcional). Foto ganha um zoom lento.

**tela_cheia**: o vídeo ou a foto ocupa a lâmina inteira, com um cartão pequeno por cima (`rotulo` + `titulo` curto, até 8 palavras). É a lâmina da vitrine ("Estilo 1 de 4") e do resultado. `midia` (vídeo vertical ou foto), `posicao` (`"topo"` põe o cartão em cima; padrão é embaixo), `som_video` (`true` toca o som do próprio vídeo; a lâmina fica no volume de conversa). Com vídeo, dura o tempo do vídeo (até 15 s): corte antes o trecho que interessa.

**numero**: número grande que conta do zero. `numero` (`"6"`, `"2.400"`, `"1,5"`), `prefixo` (`"R$ "`), `sufixo` (`" mil"`, `" min"`), `titulo` (frase curta que completa o número), `rotulo`, `texto`. Só use número verdadeiro.

**cta**: a última lâmina. `titulo` (opcional, a promessa), `palavra` (a palavra-chave), `verbo` (padrão "Comenta"), `texto` (ex. "que eu te mando o link no direct."), `dm` (opcional: a mensagem que aparece chegando no direct, ex. "Aqui está o link 👉"). A animação digita a palavra num comentário e mostra o direct chegando.

## A legenda

Escreva em `legenda`: 2 a 4 parágrafos curtos. A primeira linha repete a promessa da capa com outras palavras. Termina com o CTA (mesma palavra) ou com uma pergunta que dá vontade de responder. Sem hashtag.

## Na hora de postar (passe isso pra pessoa)

1. Suba os arquivos na ordem (01, 02, 03...). A primeira lâmina define o formato de todas.
2. Música do próprio Instagram deixa o carrossel elegível pra aba Reels. Antes de publicar, ouça a prévia: se a música abafar os efeitos sonoros das lâminas, escolha um dos dois (pra conteúdo de alcance, a música; pra demonstração, os efeitos).
3. Ligue a automação da palavra-chave ANTES de postar, mandando o que o CTA promete. O Instagram não manda direct sozinho pra quem comenta: precisa de uma ferramenta como o ManyChat (automação de comentário no post, com a palavra e a mensagem com o link). Cadastre a palavra em maiúscula, minúscula, com e sem acento, e teste comentando com outra conta.
