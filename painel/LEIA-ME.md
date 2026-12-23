# Kria · Sistema de Gestão

Painel interno da Kria para acompanhar todos os sistemas: clientes, etapa de cada projeto, e-mails e contas usadas em cada plataforma, uso dos planos grátis, cobranças e assinaturas do Gōta.

- `index.html`: o sistema (site estático, um arquivo só)
- `firestore.rules`: regras de segurança do Firestore (colar no console do Firebase)

## Como colocar no ar

1. No console do Firebase, crie um projeto novo, por exemplo `kria-sistema` (plano Spark, grátis).
2. **Authentication → Método de login:** ative **E-mail/senha**.
3. **Firestore Database:** crie o banco (modo produção) e, em **Regras**, cole o conteúdo de `firestore.rules` e publique.
4. **Configurações do projeto → Seus apps → Web (</>):** registre um app e copie o bloco `firebaseConfig`.
5. Cole o `firebaseConfig` em `window.KRIA_FIREBASE = …` no topo do `index.html`. Outra opção é colar em Configurações, dentro do sistema; nesse caso, vale só para aquele aparelho.
6. Publique o `index.html` (GitHub Pages, por exemplo em `kriasistemas.github.io/painel`, ou Cloudflare Pages).
7. Abra o sistema, clique em **Criar acesso** e crie o seu login. A primeira conta criada vira a dona; nenhuma outra conta consegue ler os dados.
8. Em **Configurações**, clique em **Importar os projetos iniciais da Kria**.

## Integração com o Gōta

Em **Integrações**, cole o `firebaseConfig` do projeto do Gōta. Depois informe onde ficam os pagamentos das líderes (coleção e nomes dos campos) e entre com o login de admin do Gōta. O sistema Kria só lê os pagamentos e soma o que foi pago no mês ao Financeiro. Ele não altera nada no Gōta, e a senha do Gōta não é guardada.

## Senhas

O sistema guarda e-mails, logins e links dos painéis, mas não guarda senhas. Use um gerenciador de senhas e anote em cada projeto onde a senha está.

## Prospecção

- A aba **Prospecção** lê `prospeccao.json`, gerado de segunda a sexta às 10h a partir da planilha "Kria — Prospecção" do Muse (`tools/prospeccao.py`).
- O andamento de cada empresa (etapa, reunião, anotações, valores fechados) fica no Firestore em `config/prospeccao`, então a atualização diária nunca apaga o que você marcou.
- Ao marcar **Fechado**, o painel cria (ou atualiza) o projeto com a implantação e a mensalidade.

## Arquivos de apoio

- `prototipos.json`: protótipos publicados no GitHub Pages; o painel oferece adicionar os que faltam em Projetos.
- Os e-mails das plataformas não ficam no repositório (ele é público): ficam só no Firestore, dentro de cada projeto.

## Agentes de IA

- Servidor: Cloudflare Worker `kria-agentes` (conta kriasistemas), código em `agentes/worker.js`. Ele só atende o painel logado com kriasistemas@gmail.com (confere o token do Firebase) e guarda a chave da API do Claude como segredo `ANTHROPIC_API_KEY`.
- **Prospector** (modelo rápido): qualifica e dá nota de 0 a 100 às empresas do Muse. Botão "Qualificar com IA" na Prospecção.
- **Mensagens** (SDR): primeira mensagem, resposta a dúvidas e objeções, proposta de reunião (abre o evento na agenda macdowellrobson@gmail.com).
- **Follow-up**: depois de 3 dias sem resposta, prepara a próxima mensagem (até 3 tentativas).
- A conversa de cada empresa fica no Firestore (`config/prospeccao`, campo `msgs` de cada empresa). O envio é pelo seu WhatsApp/Instagram; o painel registra.
- O **Construtor** de protótipos roda na tarefa agendada do Claude (seg a sex, 10h).
