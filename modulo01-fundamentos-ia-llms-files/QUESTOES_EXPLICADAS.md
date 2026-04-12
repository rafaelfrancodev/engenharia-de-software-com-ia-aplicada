# Questões Explicadas — Fundamentos de IA e LLMs para Programadores

Documento com as 10 questões, a alternativa correta, explicação detalhada e análise do porquê as demais estão erradas.

---

## Questão 01 — Neo4j como vector database

**Pergunta:** Segundo a aula, por que o Neo4j pode ser usado como vector database?

**Resposta correta: C** — Porque ele armazena chunks como nós, embeddings como propriedades e permite índice/consulta vetorial.

### Explicação
O Neo4j é nativamente um banco de grafos, mas ganhou suporte a **índices vetoriais**, o que permite usá-lo como *vector database* em aplicações de RAG. A ideia é:

- Cada **chunk** de texto vira um **nó** no grafo.
- O **embedding** (vetor numérico) desse chunk é armazenado como uma **propriedade** do nó.
- Um **índice vetorial** é criado sobre essa propriedade, permitindo buscas por similaridade (ex.: cosine similarity) de forma eficiente.
- Bônus: como é um grafo, você pode combinar busca vetorial com relacionamentos entre nós (ex.: "chunks do mesmo documento", "chunks citados por X").

### Por que as outras estão erradas
- **A:** Neo4j não converte PDFs automaticamente — isso é feito por bibliotecas externas (LangChain, LlamaIndex, etc.).
- **B:** Ele **não substitui** embeddings por busca por palavra-chave; ele **usa** embeddings para busca vetorial.
- **D:** Neo4j roda local, em container ou cloud — não exige cloud/API.
- **E:** Neo4j não tem LLM embutida; ele armazena/consulta dados.

---

## Questão 02 — Busca por similaridade

**Pergunta:** Na aula, "busca por similaridade" foi descrita como:

**Resposta correta: C** — Comparar embeddings e retornar trechos com sentido parecido ao da pergunta.

### Explicação
**Busca por similaridade** é a fundação do RAG. Em vez de procurar palavras exatas (como um Ctrl+F), o sistema:

1. Converte a pergunta do usuário em um **embedding** (vetor numérico).
2. Compara esse vetor com os embeddings de todos os chunks indexados usando uma métrica de distância (cosine similarity, dot product, euclidean).
3. Retorna os chunks cujos vetores estão **mais próximos** — ou seja, semanticamente parecidos.

O grande poder disso: você pode perguntar *"Como treinar um modelo de linguagem?"* e recuperar um trecho que fala *"fine-tuning de LLMs"*, mesmo sem nenhuma palavra em comum.

### Por que as outras estão erradas
- **A:** Isso é **treinamento/fine-tuning**, não busca.
- **B:** Isso é **busca literal/keyword search**, o oposto de busca semântica.
- **D:** Isso é **ordenação/ranking tradicional**, não usa significado.
- **E:** Isso descreve a LLM **gerando** resposta sem contexto — é justamente o que o RAG quer evitar.

---

## Questão 03 — O que é um tensor no TensorFlow.js

**Pergunta:** No contexto do TensorFlow.js, o que é um tensor?

**Resposta correta: D** — Uma lista/matriz de números usada como base para algoritmos aprenderem padrões.

### Explicação
Um **tensor** é a estrutura de dados fundamental em bibliotecas de ML como TensorFlow e PyTorch. Ele generaliza:

- **Escalar** (tensor 0D): um único número, ex.: `5`.
- **Vetor** (tensor 1D): lista de números, ex.: `[1, 2, 3]`.
- **Matriz** (tensor 2D): tabela, ex.: `[[1,2],[3,4]]`.
- **Tensor ND**: generalização para N dimensões (ex.: uma imagem RGB é um tensor 3D: altura × largura × canais).

Todos os dados em ML (texto, imagem, áudio) são convertidos em tensores para serem processados, e todas as operações de aprendizado (multiplicações, convoluções, atenção) são operações tensoriais.

### Por que as outras estão erradas
- **A:** Isso descreve *sampling* (decoding de LLMs).
- **B:** Um objeto JS não é um tensor — tensor é estritamente numérico.
- **C:** Isso é *argmax*, uma operação que **usa** tensores, mas não é o tensor em si.
- **E:** Tensor não é um banco de dados; é uma estrutura de dados em memória.

---

## Questão 04 — Embeddings e Transformer

**Pergunta:** Analise:
I. "Embeddings colocam tokens num espaço numérico com semântica aproximada."
II. "O Transformer transforma esses vetores em representações contextualizadas, reduzindo ambiguidades."

**Resposta correta: B** — I e II são verdadeiras: embeddings são base; Transformer contextualiza.

### Explicação
As duas afirmações descrevem com precisão o fluxo de processamento de um modelo Transformer:

- **Afirmação I (embeddings):** Cada token recebe um **vetor inicial** que representa seu significado "estático" — aquele que ele teria isolado, fora de contexto. Palavras semanticamente próximas ficam próximas no espaço vetorial. Esse é o ponto de partida.
- **Afirmação II (Transformer/self-attention):** O Transformer pega esses embeddings iniciais e, através das camadas de **self-attention**, produz **embeddings contextualizados** — onde o vetor de cada token é enriquecido com informações dos tokens ao redor. Assim, a palavra "banco" em *"sentei no banco da praça"* vira um vetor diferente de "banco" em *"fui ao banco sacar dinheiro"*. É aí que ambiguidades são resolvidas.

### Por que as outras estão erradas
- **A:** Embeddings também geram vetores — não é só o Transformer.
- **C:** Tokenização apenas quebra o texto; não resolve ambiguidade semântica.
- **D:** Decoding (Top-P/Top-K) atua só no sampling final, não na compreensão.
- **E:** Embeddings **não** carregam o contexto completo — eles são estáticos até passarem pelo Transformer.

---

## Questão 05 — Sufixo q4f32_1 no WebLLM/MLC

**Pergunta:** Rodando um modelo no navegador via WebLLM/MLC com sufixo `q4f32_1`, qual interpretação é mais adequada?

**Resposta correta: B** — Pesos em 4 bits; ativações/cálculos intermediários em float32; "_1" é uma variante da receita.

### Explicação
O sufixo `q4f32_1` é uma **nomenclatura padrão** do MLC/WebLLM para descrever a receita de quantização aplicada ao modelo:

- **q4** → *quantization 4 bits*: os **pesos** do modelo (os parâmetros aprendidos) foram comprimidos de 16/32 bits para apenas 4 bits. Isso reduz drasticamente o tamanho do arquivo (crítico para rodar no navegador), com pouca perda de qualidade.
- **f32** → *float 32*: as **ativações** e cálculos intermediários (o que flui entre as camadas durante a inferência) permanecem em float32, preservando precisão numérica.
- **_1** → identifica a **variante/versão da receita** de quantização (agrupamento de pesos, estratégia de calibração, etc.). Não tem a ver com "treino do zero" nem "sem calibração".

**Em resumo:** comprime-se o que ocupa espaço (pesos), mantém-se precisão onde importa (cálculos), e o `_1` é só qual "sabor" da receita foi aplicado.

### Por que as outras estão erradas
- **A:** Inverte pesos e ativações; "_1" não significa treino do zero.
- **C:** Ativações em f32, não em 16 bits; "_1" não indica ausência de calibração.
- **D:** Pesos são 4 bits, não 16; "_1" não é número de tokens.
- **E:** Ativações são f32, não 16 bits; "_1" não é calibração.

---

## Questão 06 — Estratégia de indexação para RAG

**Pergunta:** Estratégia mais correta para indexar material grande e maximizar recuperação de trechos úteis?

**Resposta correta: E** — Indexar por parágrafos/trechos coerentes (chunks), com sobreposição leve quando necessário.

### Explicação
A estratégia de *chunking* busca o **equilíbrio** certo entre contexto e especificidade:

- **Chunks muito grandes** (páginas inteiras ou texto todo): o embedding vira uma "média semântica" de vários tópicos, perdendo precisão — a busca retorna o documento, mas não o trecho útil.
- **Chunks muito pequenos** (títulos ou linha por linha): perdem contexto — uma linha isolada raramente carrega significado suficiente, e títulos não contêm a informação em si.
- **Parágrafos/trechos coerentes com overlap:** cada chunk representa **uma ideia completa** (embedding rico e específico), e a **sobreposição leve** entre chunks vizinhos evita que frases-chave sejam cortadas nas fronteiras.

**Resumo:** chunks coerentes = embeddings precisos; overlap = segurança nas bordas. É o padrão recomendado em sistemas RAG.

### Por que as outras estão erradas
- **A:** Embeddings **não** funcionam melhor com textos muito longos — diluem o significado.
- **B:** Um único embedding para o texto todo é ainda pior, total perda de granularidade.
- **C:** Só títulos não têm conteúdo suficiente para responder perguntas.
- **D:** Linha por linha perde contexto e explode o número de chunks sem ganho.

---

## Questão 07 — O que são embeddings em LLMs

**Pergunta:** Em LLMs, o termo embeddings se refere a:

**Resposta correta: E** — Vetores numéricos que representam tokens em um espaço semântico.

### Explicação
*Embeddings* são a **ponte entre linguagem e matemática** — o que permite ao modelo processar texto como números:

- Cada **token** é convertido em um **vetor** de centenas ou milhares de dimensões (ex.: 768, 1536, 3072).
- Esse vetor posiciona o token em um **espaço semântico multidimensional**, onde distância e direção refletem relações de significado.
- Tokens com sentidos parecidos ficam próximos; tokens não relacionados ficam distantes.
- Exemplo clássico: `rei - homem + mulher ≈ rainha` — significado virou geometria.

### Por que as outras estão erradas
- **A:** Descreve *sampling* (decoding).
- **B:** Descreve o parâmetro *temperature*.
- **C:** Descreve *tokenização*, etapa anterior aos embeddings.
- **D:** Descreve *attention*, que **opera sobre** embeddings, mas não é o embedding.

---

## Questão 08 — Resolver referência pronominal

**Pergunta:** Em "A Maria contou para a Ana que ela foi promovida", qual componente decide a quem "ela" se refere?

**Resposta correta: B** — Self-attention, pois pesa tokens relevantes para resolver a referência.

### Explicação
Esse é um caso clássico de **resolução de correferência**, tarefa para a qual o **self-attention** foi desenhado.

**Como funciona:** Quando o Transformer processa o token "ela", o self-attention calcula um **peso de atenção** entre "ela" e **cada outro token** da frase. Esses pesos respondem: *"quanto cada token influencia a representação contextualizada de 'ela'?"*

- Se o modelo aprendeu que "promovida" se liga ao sujeito da ação, dá mais peso a "Maria".
- Se o contexto sugerir o objeto indireto, dá mais peso a "Ana".

O vetor de "ela" deixa de ser um embedding genérico de pronome e passa a carregar uma **representação contextualizada**, enriquecida com as informações dos tokens mais relevantes.

### Por que as outras estão erradas
- **A (Tokenização):** Só quebra o texto, não interpreta referências.
- **C (Temperature)** e **D (Top-K):** Parâmetros de **decoding**, atuam só na geração final — não resolvem correferência.
- **E (Embeddings posicionais):** Informam **ordem** dos tokens, mas sozinhos não decidem semântica — são só um ingrediente que o self-attention usa.

---

## Questão 09 — O que é RAG

**Pergunta:** O que é RAG (Retrieval-Augmented Generation)?

**Resposta correta: E** — Um padrão em que o sistema busca informação externa relevante e injeta trechos no contexto antes da LLM responder.

### Explicação
**RAG** combina **busca** (retrieval) com **geração de texto** (generation) para resolver a maior limitação das LLMs: elas só "sabem" o que viram no treino e alucinam quando não têm a informação.

**Fluxo em 4 etapas:**
1. **Indexação (offline):** quebra documentos em chunks, gera embeddings e salva num *vector database*.
2. **Retrieval:** converte a pergunta em embedding e busca por similaridade os chunks mais relevantes.
3. **Augmentation:** injeta os chunks recuperados no prompt junto com a pergunta.
4. **Generation:** a LLM responde **grounded** (ancorada) nos trechos fornecidos.

**Benefícios:**
- Reduz alucinações (respostas baseadas em fontes reais).
- Permite conhecimento atualizado sem re-treinar o modelo.
- Funciona com dados privados/internos.
- Oferece rastreabilidade das fontes.

### Por que as outras estão erradas
- **A:** Descreve parâmetros de **decoding**, não retrieval.
- **B:** RAG **depende** de embeddings, não os elimina.
- **C:** Descreve **fine-tuning**, que ajusta pesos — RAG não altera o modelo.
- **D:** Descreve **tool use/agents**, que é executar ações, não recuperar conhecimento.

---

## Questão 10 — Temperature reduz alucinação?

**Pergunta:** "Se eu aumentar a temperature, o modelo vai 'entender melhor' o contexto e alucinar menos." Avalie.

**Resposta correta: B** — Incorreta: temperature altera amostragem; não melhora factualidade por si só.

### Explicação
A fala confunde **compreensão** (o que o modelo entende) com **amostragem** (como ele escolhe o próximo token). Temperature atua **apenas na amostragem**.

**O que temperature faz, de fato:**
Ao gerar cada token, a LLM produz uma distribuição de probabilidades sobre o vocabulário. Temperature **achata ou acentua** essa distribuição:

- **Temperature baixa (0.2):** distribuição mais "afiada" → saída determinística, conservadora.
- **Temperature alta (1.2):** distribuição mais "plana" → saída criativa, variada, mas também **mais propensa a alucinar**, porque tokens improváveis ganham chance real.

**Aumentar temperature geralmente PIORA alucinações**, não melhora. Para reduzir alucinações, o caminho é:
- Diminuir temperature.
- Usar **RAG** (fornecer contexto factual).
- Instruções claras e escopo restrito.
- Validação contra fontes confiáveis.

### Por que as outras estão erradas
- **A:** Alucinação não depende só do limite de tokens; depende de muitos fatores.
- **C:** Temperature **não altera** o mecanismo de atenção — attention é fixo após o treino; temperature age só no sampling.
- **D:** Temperature **não substitui** Top-K/Top-P; são complementares.
- **E:** Temperature **não aumenta compreensão** — compreensão vem dos embeddings + self-attention, antes do sampling.

**Resumo mental:** *Temperature não muda o que o modelo sabe — muda só o quão "ousado" ele é na hora de escolher palavras.* É um controle de **criatividade vs. previsibilidade**, não de inteligência ou factualidade.

---

## Gabarito resumido

| Questão | Resposta |
|---------|----------|
| 01 | C |
| 02 | C |
| 03 | D |
| 04 | B |
| 05 | B |
| 06 | E |
| 07 | E |
| 08 | B |
| 09 | E |
| 10 | B |
