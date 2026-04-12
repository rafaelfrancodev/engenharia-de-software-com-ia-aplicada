# 📚 AI & LLM Foundations for Developers — Summary

Curso prático de Inteligência Artificial voltado a desenvolvedores web, com foco em JavaScript, execução no navegador e integração de LLMs em projetos reais. O objetivo não é formar cientistas de dados, mas sim capacitar devs a entender, usar e orquestrar modelos de AI já existentes, aplicando-os a problemas concretos do dia a dia.

---

## 📦 Module 01 — Introdução ao Curso e AI com JavaScript
Módulo de boas-vindas e posicionamento do curso: apresenta a filosofia de aprendizado pela prática, o escopo (AI aplicada a web developers) e justifica por que JavaScript é uma linguagem estratégica para o futuro da AI, especialmente com o movimento de WebAI e Web 4.0.

### 🧠 Summary
- O curso é estruturado para devs que querem *usar* AI em produtos reais, integrando APIs, modelos prontos e executando inteligência artificial diretamente no navegador.
- A proposta é sair do "AI é mágica" e entender como LLMs, embeddings, vector databases, agentes, MCP e RAG realmente funcionam na prática.
- JavaScript é apresentado como linguagem única no contexto atual: é a única nativamente reconhecida por navegadores, o que permite rodar modelos de AI 100% no client-side, processar áudio, vídeo e imagem sem depender de servidores externos como OpenAI.
- O módulo introduz o conceito de Web 4.0 — uma internet pensada para agentes de AI, em que sites são preparados para serem consumidos e automatizados por LLMs.
- Recomenda-se criar projetos pessoais em cada módulo, estendendo os exemplos a contextos diferentes, como forma real de fixação.

### 🔍 Key Concepts
- **Artificial Intelligence (AI)**: conjunto de técnicas que permitem a máquinas executar tarefas inspiradas no comportamento humano.
- **WebAI**: execução de modelos de AI diretamente no navegador do cliente, sem custo de servidor.
- **Web 4.0**: nova geração da web focada em agentes de AI consumindo páginas de forma autônoma.
- **Client-side AI**: rodar LLMs, embeddings e inference na máquina do usuário final, economizando custos de API.

### ⚙️ Practical Insights
- É possível rodar modelos pesados (LLMs, visão computacional) no navegador, eliminando a necessidade de pagar por APIs externas para tarefas simples.
- Integração de APIs da OpenAI ainda faz sentido, mas há alternativas viáveis e gratuitas via WebAI, Ollama local e OpenRouter.
- Aprender AI com JavaScript dá vantagem competitiva frente a devs que só sabem integrar APIs prontas.

---

## 📦 Module 02 — Fundamentos de Machine Learning, Teachable Machine e TensorFlow.js
Módulo que desmistifica os termos centrais de AI/ML e coloca o aluno para treinar seus primeiros modelos, primeiro visualmente com o Teachable Machine e depois em código com o TensorFlow.js, construindo uma neural network do zero.

### 🧠 Summary
- Diferencia com clareza **Artificial Intelligence**, **Machine Learning** e **Deep Learning**: AI é o guarda-chuva, ML é a subárea que aprende padrões a partir de dados, e Deep Learning é a especialização que usa múltiplas camadas (neural networks) para extrair padrões complexos.
- Mostra na prática, com um caso real de 10 anos atrás usando sensores de smartwatch, como ML substitui ifs e números mágicos por aprendizado baseado em exemplos.
- Apresenta o **Teachable Machine** do Google como porta de entrada: treinar modelos de imagem, áudio e poses via webcam, exportar como HTML/TensorFlow.js e consumir no navegador sem escrever código.
- Introduz conceitos fundamentais: **tensores** (vetores multidimensionais numéricos), **normalização** (converter valores para faixa 0–1), **one-hot encoding** (para categorias), **hidden layers**, **neurons**, **activation functions** (como `relu`) e **training epochs**.
- Guia o aluno a construir, em Node.js + TensorFlow.js, uma rede neural sequencial para classificar pessoas em categorias (Premium/Medium/Basic) com base em idade, cor preferida e localização, mostrando o ciclo completo: preparar dados → criar modelo → treinar → prever.

### 🔍 Key Concepts
- **Machine Learning**: algoritmos que aprendem padrões a partir de dados em vez de regras fixas.
- **Deep Learning**: ML baseado em neural networks com múltiplas hidden layers.
- **Tensor**: estrutura numérica multidimensional usada como entrada/saída de modelos.
- **Normalization**: técnica de escalar features numéricas para que o modelo aprenda melhor.
- **One-hot encoding**: representação de categorias como vetores binários.
- **Neural network** / **hidden layer** / **neuron**: camadas de mini-calculadoras que detectam padrões.
- **Training epoch**: cada passagem completa do dataset durante o treinamento.
- **Teachable Machine**: ferramenta no-code do Google para treinar modelos e exportar para TensorFlow.js.
- **Transfer learning**: reaproveitar modelos já treinados, adicionando novas classes por cima.

### ⚙️ Practical Insights
- Para casos reais, a quantidade e diversidade de dados é muito mais importante do que a arquitetura do modelo.
- Datasets públicos do **Kaggle** são excelentes para prototipar modelos de classificação sem coletar dados do zero.
- TensorFlow.js permite rodar o ciclo completo de training/inference tanto em Node.js quanto no navegador, sem depender de Python.
- Para devs web, o foco deve ser usar modelos prontos e adaptá-los, e não treinar do zero como engenheiros de ML.

---

## 📦 Module 03 — Sistema de Recomendação com TensorFlow.js
Módulo prático dividido em 7 partes em que o aluno constrói, do zero, um sistema de recomendação de produtos baseado em histórico de compras, totalmente no navegador, usando Web Workers e TensorFlow.js.

### 🧠 Summary
- Objetivo: dado um catálogo de produtos e usuários com histórico de compras, recomendar os produtos mais relevantes para cada cliente, inclusive para usuários sem histórico (cold start).
- O projeto é arquitetado com **Web Workers** para que o training da neural network aconteça em segundo plano, mantendo a UI responsiva.
- O pipeline cobre: carregar catálogo (JSON) → transformar produtos em vetores com pesos por categoria, cor, preço e idade → normalizar os dados → gerar tensores → configurar uma neural network sequencial com múltiplas `dense layers` (128 → 64 → 32 neurônios) e ativação `relu`.
- Para usuários novos sem compras, o encoding ignora categoria/preço/cor e usa apenas a idade normalizada com peso alto, fazendo com que a rede recomende com base em clientes de perfil etário similar.
- Desafio final: substituir o armazenamento em memória por um vector database real (ChromaDB, pgvector no Postgres etc.) e integrar o modelo com um banco de dados de produção, buscando os N clientes mais próximos antes de rodar `predict`.

### 🔍 Key Concepts
- **Recommendation system**: modelo que ordena itens segundo a probabilidade de interesse do usuário.
- **Feature weighting**: atribuir pesos diferentes a cada atributo (categoria, cor, preço, idade) para guiar a rede.
- **Embedding de produto/usuário**: representação vetorial numérica de um item ou cliente.
- **Dense layer**: camada totalmente conectada que aprende combinações não-lineares das features.
- **Cold start**: desafio de recomendar para usuários sem histórico.
- **Vector database**: banco especializado em armazenar e buscar vetores por similaridade (ChromaDB, pgvector).
- **Web Worker**: thread paralela no navegador usada para processamento pesado sem travar a UI.

### ⚙️ Practical Insights
- É possível rodar training e inference de uma neural network completa 100% no navegador usando TensorFlow.js + Web Workers.
- Para produção, o correto é persistir os vetores em um vector database e recuperar candidatos antes de chamar o modelo, evitando processar toda a base em memória.
- O conceito aprendido aqui se aplica diretamente a recomendações de filmes, livros, músicas e qualquer catálogo com histórico de interação.

---

## 📦 Module 04 — Detecção de Objetos com YOLO + TensorFlow.js (Duck Hunt)
Módulo em que o aluno ensina uma AI a jogar sozinha o clássico Duck Hunt usando um modelo YOLO convertido para TensorFlow.js, aprendendo na prática como usar modelos pré-treinados em vez de construir tudo do zero.

### 🧠 Summary
- A proposta é mudar a filosofia: em vez de treinar do zero, usar modelos de detecção de objetos já maduros (**YOLO — You Only Look Once**) e integrá-los a uma aplicação real.
- YOLO é um modelo de visão computacional que, dada uma imagem, retorna bounding boxes, scores e classes para todos os objetos encontrados. Foi originalmente treinado em PyTorch e convertido para TensorFlow.js, permitindo inference no navegador.
- O jogo Duck Hunt foi portado para a web com Pixi.js. O modelo YOLO identifica os patos como `kite` (pipa), retorna as coordenadas e o código dispara cliques automáticos na posição detectada, fazendo a AI jogar sozinha.
- O pipeline cobre: carregar o modelo (`tf.loadGraphModel`), fazer *warm-up* com um `dummy input`, converter frames do canvas em tensores normalizados, executar `model.executeAsync`, processar as predictions com um gerador (função `*`), aplicar um `classThreshold` e descartar tensores (`tf.dispose`) para evitar memory leaks.
- Reforça que, com poucas linhas, é possível estender o modelo para detectar novas classes (ex.: prateleiras vazias) e aplicá-lo a problemas reais de negócio.

### 🔍 Key Concepts
- **Object detection**: identificação e localização de múltiplos objetos em uma imagem.
- **YOLO (You Only Look Once)**: arquitetura de detecção de objetos rápida e popular.
- **Bounding box**: retângulo com coordenadas que delimita um objeto detectado.
- **Confidence score / threshold**: probabilidade retornada pelo modelo; usada para filtrar detecções fracas.
- **Model warm-up**: primeira execução com input fake para carregar pesos em cache.
- **Tensor disposal**: liberação explícita de tensores para evitar memory leaks no navegador.
- **Model conversion**: converter modelos PyTorch/TensorFlow em formato TensorFlow.js.

### ⚙️ Practical Insights
- Modelos pré-treinados resolvem 90% dos casos práticos; raramente vale a pena treinar do zero.
- O mesmo pipeline (imagem → tensor → model → bounding boxes → ação) pode ser reusado para automação de testes visuais, análise de prateleiras no varejo, monitoramento de câmeras, QA visual e muito mais.
- A comunidade open source disponibiliza modelos prontos, e com JavaScript é trivial integrá-los em qualquer página web.

---

## 📦 Module 05 — Reinforcement Learning, Algoritmos Genéticos, LLMs, WebAI e WebMCP
Módulo mais denso conceitualmente, cobrindo desde aprendizado por tentativa e erro até como LLMs funcionam internamente e como rodar modelos multimodais direto no navegador do cliente.

### 🧠 Summary
- **Reinforcement learning**: o agente aprende por tentativa e erro, recebendo recompensas (ex.: jogo da cobrinha, robótica, direção autônoma). O grande desafio é balancear exploração (tentar o novo) e exploração (repetir o que funciona).
- **Genetic algorithms**: abordagem inspirada na evolução biológica. Várias soluções aleatórias competem, as melhores são selecionadas, mesclam-se (crossover) e sofrem mutação, gerando soluções inesperadas e altamente otimizadas — exemplificado com uma simulação de evolução de carros no navegador.
- **Como LLMs funcionam passo a passo**: explica a sigla **GPT** (Generative Pre-trained Transformer), o conceito de **tokenization** (texto quebrado em tokens numéricos), **embeddings** (vetores de significado), **Transformer** e **attention**. A famosa equação "rei − homem + mulher = rainha" é usada para ilustrar como embeddings capturam relações semânticas no espaço vetorial.
- **Geração token por token**: o modelo não "pensa" como humano; ele prevê o próximo token mais provável com base no contexto. Tokens não são palavras — pontuação, espaços e partes de palavras contam separadamente, o que afeta limites de API.
- **WebAI**: rodar LLMs direto no navegador. Demonstrações de agente de viagens com Gemma, uso de DeepSeek local, e os novos modelos embarcados no Chrome (Gemini Nano) via APIs experimentais (prompt, translator, summarizer, writer) ativáveis em `chrome://flags`.
- **Temperature** e **topK**: parâmetros que controlam a aleatoriedade da geração de texto, explicados na prática.
- **Multimodalidade**: a Prompt API do Chrome agora aceita texto, áudio e imagem como input, permitindo transcrever, descrever imagens e conversar com mídia — tudo localmente.
- **WebMCP**: iniciativa conjunta Google + Microsoft para padronizar como páginas web expõem ferramentas consumíveis por agentes de AI embarcados no navegador.

### 🔍 Key Concepts
- **Reinforcement learning**: aprendizado por recompensa e punição.
- **Genetic algorithm**: otimização evolutiva via seleção, crossover e mutação.
- **LLM (Large Language Model)**: modelo de linguagem treinado em grandes volumes de texto.
- **Token / tokenization**: unidade numérica mínima com que um LLM opera.
- **Embedding**: representação vetorial de significado semântico.
- **Transformer / attention**: arquitetura central dos LLMs modernos, capaz de focar em partes relevantes do contexto.
- **Temperature / topK**: controles de criatividade e diversidade da geração.
- **WebAI**: rodar modelos de AI diretamente no browser, sem backend.
- **Gemini Nano**: modelo pequeno embarcado no Chrome para uso local.
- **Multimodal model**: aceita múltiplos tipos de input (texto, áudio, imagem).
- **WebMCP**: protocolo em desenvolvimento para expor ferramentas a agentes de AI no navegador.

### ⚙️ Practical Insights
- Rodar modelos no navegador elimina custos de API, preserva privacidade do usuário e funciona offline após o download inicial.
- O tamanho dos modelos (Gemma 2.5 GB, DeepSeek 1.3 GB) ainda é um obstáculo para adoção massiva — por isso a iniciativa de embarcá-los nativamente no Chrome é tão relevante.
- Entender tokenization é essencial para calcular custos de API e dimensionar janelas de contexto corretamente.

---

## 📦 Module 06 — Prompt Engineering e JSON Prompts para Reduzir Alucinações
Módulo focado em extrair respostas consistentes de LLMs, atacando diretamente o problema das alucinações com técnicas estruturadas de prompt engineering.

### 🧠 Summary
- LLMs são sistemas probabilísticos que preveem o próximo token — quando o prompt é vago, o modelo preenche lacunas com informação plausível mas falsa (alucinação).
- Apresenta o template de **prompt engineering da Anthropic**, dividido em 10 blocos: contexto da tarefa, tone, fonte da verdade (reference material), histórico, regras, exemplos (few-shot), instrução principal, reforço, validação e formato de saída.
- O alinhamento da persona (role), do tom e da fonte da verdade é o que mais reduz alucinações, porque elimina ambiguidade sobre quem o modelo deve ser e em que ele deve se basear.
- **JSON Prompt**: técnica de estruturar o prompt como objeto JSON em vez de texto livre. Separa intenções em campos claros (`meta`, `role`, `context`, `task`, `constraints`, `output`), funcionando como configuração versionável em vez de uma conversa.
- Benefícios do JSON Prompt: menor ambiguidade, saída previsível (ótimo para integrar com código, parsing com Zod/AJV), reuso entre rotas/áreas, testabilidade e menos retrabalho (menos idas e voltas para corrigir o formato).
- JSON não é bala de prata: gasta mais tokens na estrutura, mas normalmente economiza no total ao reduzir tentativas e correções.

### 🔍 Key Concepts
- **Prompt engineering**: disciplina de projetar instruções que extraem o máximo de qualidade e consistência dos LLMs.
- **Hallucination**: resposta inventada com confiança excessiva, causada por falta de contexto ou ambiguidade.
- **Role / persona**: papel atribuído ao modelo para guiar o tom e escopo das respostas.
- **Reference material / ground truth**: documentos de verdade injetados no contexto para o modelo se ancorar.
- **Few-shot examples**: exemplos de entrada/saída dentro do prompt para demonstrar o comportamento esperado.
- **JSON Prompt**: prompt estruturado em JSON, tratado como configuração versionável.
- **Output schema**: definição formal do formato de resposta esperado, validado com Zod, AJV, Yup etc.

### ⚙️ Practical Insights
- Antes de pedir algo ao modelo, fornecer documentação atualizada (via RAG/MCP) é a forma mais eficiente de evitar respostas erradas sobre APIs que mudaram.
- Versionar prompts como arquivos JSON no repositório permite testes A/B, diffs e revisão em pull requests, tratando prompt como código.
- Forçar saída em JSON com schema valida o contrato e torna a integração com backends muito mais robusta.

---

## 📦 Module 07 — VS Code, Cursor, Windsurf e Agentes com Loops/Ferramentas
Módulo que apresenta o novo ecossistema de editores com AI integrada, comparando VS Code, Cursor e Windsurf, e mergulha no conceito de agentes de AI com loops e ferramentas.

### 🧠 Summary
- Os três principais editores da nova era (VS Code, Cursor, Windsurf) são todos baseados no VS Code como plataforma, porque seu ecossistema de extensões e UX já era imbatível. Cursor e Windsurf viraram forks AI-first.
- Os volumes de investimento são impressionantes: Cursor atingiu valuation de US$ 29 bi, Windsurf (Codeium) captou US$ 150 mi a US$ 1,2 bi e quase foi comprado pela OpenAI por US$ 3 bi.
- O VS Code Chat hoje oferece três modos nativos: **Ask** (perguntas rápidas), **Edit** (mudanças guiadas), **Plan** (cria plano antes de executar) e **Agent** (execução autônoma usando ferramentas).
- **Agentes customizáveis**: são arquivos de configuração de prompts (personas) com ferramentas restritas, que o VS Code carrega como identidades reutilizáveis para tarefas repetitivas.
- **Agente de AI** é um sistema que usa uma LLM como motor de decisão, acoplado a ferramentas e a um loop de execução: objetivo → plano → ações → observação → iteração → entrega final.
- Arquitetura típica de agentes: **planner**, **implementer**, **reviewer**, **QA agent**, **docs agent** — cada um com papel, permissões e ferramentas próprias, reduzindo risco de ações destrutivas.
- **Spec Driven Development**: antes de deixar um agente implementar algo, escreva uma especificação clara com critérios de aceite, contrato de API, não-requisitos e plano de testes. Isso reduz drasticamente a improvisação do modelo.

### 🔍 Key Concepts
- **AI-first editor**: IDE construído com integração de AI como recurso principal, não como plugin.
- **VS Code agents (Ask, Edit, Plan, Agent)**: os quatro modos de interação com o chat do VS Code.
- **Custom agent / persona**: arquivo de configuração com prompt + ferramentas definindo um "personagem" especialista.
- **Agent loop**: ciclo objetivo → plano → ação → observação → iteração → entrega.
- **Tool use**: capacidade do agente de chamar ferramentas externas (terminal, file system, APIs).
- **Spec Driven Development**: metodologia de fornecer especificações detalhadas antes da execução do agente.

### ⚙️ Practical Insights
- Sem uma spec clara, o agente improvisa e preenche lacunas — resultando em código errado com aparência de certo.
- Separar agentes por papel (planner só planeja, implementer só edita, reviewer só revisa) evita ações destrutivas acidentais como deploy não autorizado.
- Quem escreve as melhores specs e os melhores prompts entrega mais valor que quem sabe as melhores sintaxes — prompt engineering virou uma skill central de engenharia de software.

---

## 📦 Module 08 — Model Context Protocol (MCP), Playwright MCP, Context-7 e Grafana MCP
Módulo prático e extenso sobre o **Model Context Protocol**, mostrando como servidores MCP expandem capacidades de agentes de AI para navegar em sites, consultar documentação atualizada, gerar testes e investigar incidentes em produção.

### 🧠 Summary
- **MCP** (Model Context Protocol), lançado pela Anthropic em novembro de 2024, é um padrão aberto para conectar LLMs a ferramentas externas — APIs, bancos de dados, arquivos, navegadores, observabilidade.
- Um servidor MCP expõe três tipos de elementos: **tools** (ações que o modelo pode disparar), **resources** (dados para contexto) e **prompts** (templates auxiliares). O cliente (editor) monta a lista e injeta no contexto do modelo.
- MCP é comparado a "USB-C para apps de AI": padroniza a conexão entre LLMs e qualquer capacidade externa.
- **Playwright MCP**: usa o engine do Playwright para dar ao agente a capacidade de abrir páginas, inspecionar seletores, preencher formulários e gerar testes automatizados. Demonstrado gerando uma suíte de testes e2e completa a partir de apenas uma URL, inclusive criando scaffolding do projeto e workflow de GitHub Actions.
- Também é usado para automação real: preencher formulários repetitivos (ex.: submissão de palestras em eventos) lendo dados de um site e inserindo em outro, sem intervenção humana.
- **Context-7**: servidor MCP que indexa documentação oficial atualizada (Next.js, BetterAuth, Node.js etc.) e injeta apenas os snippets relevantes no prompt, evitando que o modelo use APIs antigas memorizadas do treinamento. Resolve o problema clássico de LLMs sugerindo código deprecated.
- **Grafana MCP**: usado para observabilidade com AI. O projeto instrumentado com OpenTelemetry envia métricas, traces (Grafana Tempo) e logs (Grafana Loki) para o Grafana, e o agente cruza esses sinais para debugar erros 500 como um SRE experiente.
- Ecossistema complementar: servidores MCP para GitHub, Slack, Gmail, Jira etc. permitem compor automações complexas (ex.: "resuma os PRs desta semana e mande e-mail para minha chefe").

### 🔍 Key Concepts
- **MCP (Model Context Protocol)**: padrão open source para plugar capacidades externas em agentes de AI.
- **MCP server**: processo que expõe tools, resources e prompts consumíveis por um cliente LLM.
- **Tool**: ação executável (query, HTTP call, navegação).
- **Resource**: fonte de dados injetável no contexto (arquivo, tabela, log).
- **Playwright MCP**: servidor MCP para automação e testing de navegador.
- **Context-7**: servidor MCP para consulta de documentação técnica atualizada.
- **Grafana MCP**: servidor MCP para observabilidade (métricas, traces, logs).
- **OpenTelemetry**: padrão aberto de instrumentação e coleta de telemetria.
- **Vibe coding**: estilo de desenvolvimento guiado por prompts e agentes consultando documentação atualizada.

### ⚙️ Practical Insights
- Com Playwright MCP, não há mais desculpa para não entregar testes automatizados: uma única URL gera scaffolding completo, suíte de testes e CI/CD.
- Context-7 reduz drasticamente o retrabalho causado por LLMs sugerindo sintaxes antigas de bibliotecas.
- A composição de múltiplos servidores MCP permite construir agentes verticais muito poderosos (ex.: SRE assistant que investiga um incidente usando Grafana + GitHub + documentação).

---

## 📦 Module 09 — Modelos Abertos, Ollama Local, Quantization e OpenRouter
Módulo que aborda o ecossistema de modelos open weight e como orquestrar diferentes LLMs sem vendor lock-in, equilibrando custo, performance e privacidade.

### 🧠 Summary
- Diferenciação importante entre **open source** e **open weight**: quase nenhum LLM é open source de verdade (treino + dados reproduzíveis); o que existe são modelos "abertos" (pesos baixáveis), como Llama, Gemma, GPT-OSS e DeepSeek.
- Benefícios dos modelos abertos: custo controlado, privacidade total, customização e independência de provedores. Desvantagens: infraestrutura cara (GPU, energia, refrigeração), licenças restritivas (ex.: Llama tem cláusulas por tamanho de organização) e escalabilidade para concorrência é complexa.
- **Modelos sem censura**: variantes que removem as guardrails padrão, úteis para uso pessoal em temas legítimos bloqueados por excesso de cautela, mas perigosos para produto comercial (riscos éticos e legais).
- **Ollama**: ferramenta que baixa, gerencia e serve modelos localmente (MacOS/Win/Linux), com UX tipo Docker (`ollama run <model>`), API HTTP compatível e catálogo grande. É ideal para prototipação, automação pessoal e provas de conceito, mas **não é recomendado para produção em escala** — para isso usa-se **vLLM**.
- **Nomenclatura de modelos**: explica o que significa "20B" e "120B" (bilhões de parâmetros), a diferença entre parâmetros do modelo e janela de contexto (`context window`, 32k/128k/1M tokens), e a arquitetura **Mixture of Experts** (só ativa um subconjunto dos parâmetros por token).
- **Quantization**: técnica de reduzir a precisão numérica dos pesos (ex.: de 16 bits para 4 bits) para que o modelo rode em hardware mais barato. Sufixos como `Q4F32_1` indicam: pesos em 4 bits, ativações em float 32, variante 1 do MLC-LLM. Perde-se um pouco de qualidade, mas viabiliza execução em GPU comum.
- **OpenRouter**: API unificada que dá acesso a centenas de modelos de múltiplos provedores por um único endpoint compatível com OpenAI. Oferece fallback automático, routing por custo/latência/throughput, faturamento consolidado e modelos gratuitos (`:free`) para prototipar sem cartão.
- A tese central: arquitete sua aplicação apontando para um orquestrador (OpenRouter, LiteLLM etc.) em vez de um provedor específico, para poder trocar modelos quando aparecer uma opção melhor ou mais barata sem precisar refatorar.

### 🔍 Key Concepts
- **Open weight model**: modelo cujos pesos são publicamente baixáveis (Llama, Gemma, GPT-OSS, DeepSeek).
- **Ollama**: runtime local para LLMs com API HTTP e catálogo de modelos.
- **vLLM**: servidor de alta performance para servir modelos em produção com concorrência.
- **Parameters (B)**: bilhões de parâmetros; indicam capacidade do modelo.
- **Context window**: tamanho máximo em tokens que cabe em uma única chamada.
- **Mixture of Experts (MoE)**: arquitetura em que só parte dos parâmetros é ativada por token.
- **Quantization**: redução da precisão numérica dos pesos para economizar memória.
- **Open Router**: gateway/orquestrador que unifica acesso a múltiplos LLMs.
- **Vendor lock-in**: dependência excessiva de um único provedor de AI.
- **Fallback routing**: troca automática de modelo em caso de falha ou limite.

### ⚙️ Practical Insights
- Para devs solo, 16 GB de RAM + GPU decente já permitem rodar Ollama com modelos 20B localmente, eliminando custos de API em projetos pessoais.
- Em produção real, a equação muda: servir LLM próprio em escala costuma ser mais caro do que pagar provedor por token.
- OpenRouter com modelos `:free` é a melhor porta de entrada para estudar e prototipar sem gastar nada.
- Sempre isole a camada de LLM atrás de uma interface única, para poder trocar o modelo por configuração em vez de refactor.

---

## 📦 Module 10 — RAG vs MCP vs Fine-tuning, Embeddings, Busca Semântica e Neo4j
Módulo final que amarra todos os conceitos anteriores construindo um **RAG** (Retrieval-Augmented Generation) completo em JavaScript, usando embeddings locais, Neo4j como vector database e OpenRouter como LLM.

### 🧠 Summary
- Diferenciação clara entre três estratégias para dar conhecimento novo a um LLM:
  - **Fine-tuning**: modificar os pesos do modelo treinando com seus dados — caro, demorado, difícil de atualizar.
  - **RAG**: buscar trechos relevantes em uma base externa e injetar no contexto no momento da pergunta — barato, atualizável, ideal para conhecimento corporativo.
  - **MCP**: protocolo para expor capacidades e dados; pode ser o *canal* pelo qual um RAG é servido, mas são conceitos distintos.
- **Embedding**: texto transformado em vetor numérico onde textos semanticamente próximos ficam próximos no espaço. A aula usa a demonstração clássica "rei − homem + mulher = rainha" para explicar relações vetoriais.
- **Pipeline de RAG**: (1) **indexação**: ler fontes (PDFs, wikis, código), quebrar em **chunks** coerentes, gerar embeddings e salvar no vector database; (2) **consulta**: transformar a pergunta do usuário em embedding, fazer busca por similaridade (cosine/Euclidean), recuperar top-K chunks mais relevantes, opcionalmente **re-ranking**, injetar no prompt e deixar a LLM gerar a resposta ancorada nos fatos recuperados.
- **Neo4j como vector database**: além de ser um banco de grafos, o Neo4j suporta índices vetoriais nativos. Chunks viram nós com a propriedade `embedding` e metadados (título, minuto da aula, seção), permitindo combinar busca semântica com travessias de grafo.
- **Transformers.js** (HuggingFace): biblioteca que permite rodar modelos de embedding localmente em Node.js/browser, sem Docker, sem cloud, sem API key. Usada para gerar embeddings on-device.
- **LangChain.js**: canivete suíço para aplicações com LLM em JavaScript. Padroniza conexões com provedores (OpenRouter, OpenAI), prompts, pipelines e integração com vector stores como Neo4j. Substitui código artesanal por componentes reutilizáveis.
- **RAG na prática no curso**: aluno transforma uma transcrição de aula em PDF, gera embeddings com Transformers.js, armazena no Neo4j via `neo4j-driver`, faz perguntas em linguagem natural e recebe respostas fundamentadas nos trechos recuperados. LLM é consumido via **OpenRouter** com modelos gratuitos, usando **JSON prompt** para garantir estrutura na resposta.

### 🔍 Key Concepts
- **RAG (Retrieval-Augmented Generation)**: padrão de arquitetura que busca informação externa antes de gerar a resposta.
- **Fine-tuning**: re-treinar um modelo com dados próprios.
- **Embedding**: vetor que representa o significado de um texto.
- **Chunk / chunking**: pedaço coerente de texto usado como unidade de indexação.
- **Vector database / vector store**: banco especializado em busca por similaridade (Neo4j, pgvector, ChromaDB, Pinecone).
- **Semantic search**: busca por significado, não por palavra exata.
- **Top-K retrieval**: recuperar os K chunks mais similares à pergunta.
- **Re-ranking**: segunda passagem para ordenar resultados com maior precisão.
- **Neo4j**: banco de grafos com suporte nativo a índice vetorial.
- **Transformers.js**: biblioteca JS para rodar modelos Hugging Face localmente.
- **LangChain.js**: framework para compor pipelines de LLM em JavaScript.
- **Parametric vs non-parametric memory**: conhecimento dentro dos pesos vs conhecimento em base externa consultável.

### ⚙️ Practical Insights
- RAG é a abordagem padrão para adicionar conhecimento corporativo, privado ou atualizado a um LLM sem custo de fine-tuning.
- Transformers.js elimina a necessidade de infraestrutura externa para gerar embeddings, viabilizando RAG 100% local em projetos JavaScript.
- Neo4j se destaca porque permite combinar busca semântica (vetor) com relações de grafo — ideal para dados fortemente conectados (documentação, bases de conhecimento, incidentes correlacionados).
- A combinação **LangChain.js + OpenRouter + Neo4j + Transformers.js** forma um stack completo e gratuito para prototipar qualquer aplicação RAG corporativa em JavaScript.
- Dominar RAG é pré-requisito para construir assistentes de AI que respondem com base em dados reais do negócio — o caso de uso mais demandado no mercado atual.
