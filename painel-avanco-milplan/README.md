# Painel de Avanço · MILPLAN Engenharia

Painel para acompanhar ações da área: previsto x realizado por mês, por ação e por pessoa.
Com o Firebase configurado, todos os usuários veem e editam os mesmos dados em tempo real.

## Arquivos
| Arquivo | Para que serve |
|---|---|
| `index.html` | O painel (logo e chaves do Firebase embutidos) |
| `firestore.rules` | Regras de segurança para colar no Firebase |
| `.nojekyll` | Faz o GitHub Pages servir os arquivos como estão |
| `assets/logo-milplan.png` | Cópia do logo original |

---

## 1. Criar o projeto no Firebase (uma vez só)
1. Acesse https://console.firebase.google.com → **Adicionar projeto** (pode desativar o Google Analytics).
2. **Banco de dados:** menu *Build → Firestore Database → Criar banco de dados*.
   Escolha a região `southamerica-east1 (São Paulo)` e inicie em **modo de produção**.
3. **Regras:** na aba *Regras* do Firestore, apague o conteúdo, cole o arquivo `firestore.rules` e clique em **Publicar**.
4. **Login:** menu *Build → Authentication → Começar → E-mail/senha → Ativar*.
5. **Usuários:** em *Authentication → Usuários → Adicionar usuário*, crie um login (e-mail + senha) para cada pessoa que vai usar o painel.
6. **Chaves do app:** em *Configurações do projeto (engrenagem) → Seus apps → ícone Web `</>`*,
   registre o app (qualquer nome). Copie o objeto `firebaseConfig` que aparece.
7. As chaves ficam no início do `index.html` (bloco `window.FIREBASE_CONFIG`). Já estão preenchidas com o projeto **QSMS 2027**.

> As chaves do `firebaseConfig` não são senhas — podem ficar públicas no GitHub.
> Quem protege os dados são o login e as regras do passo 3.

## 2. Publicar no GitHub Pages
1. Crie um repositório e envie todos os arquivos desta pasta (*Add file → Upload files*).
2. *Settings → Pages* → *Deploy from a branch* → branch `main`, pasta `/ (root)` → **Save**.
3. Em 1–2 minutos o painel estará em `https://SEU-USUARIO.github.io/NOME-DO-REPO/`.

## 3. Autorizar o endereço do GitHub no Firebase
Em *Authentication → Configurações → Domínios autorizados → Adicionar domínio*,
adicione `SEU-USUARIO.github.io`. **Sem isso o login não funciona no site publicado.**

---

## Como usar
- **Visão geral** – indicadores e gráficos; filtros por área, pessoa e ação (gráficos, indicadores e tabela seguem o filtro) (clicar numa barra também filtra).
- **Ações e previsto** – ações, responsáveis (pessoas e áreas) e previsto por mês. Clique no **lápis** ao lado do nome para
  editar o lançamento: dá para digitar o *avanço do mês* (ex.: 25, 12,5) ou o *acumulado*.
  Toda mudança na distribuição fica registrada no **histórico de reprogramação** da ação
  (data, quem mudou, motivo e meses alterados). O selo ↻ mostra quantas vezes a ação foi reprogramada.
- **Reportar avanço** – avanço (0–100) e comentário por ação e mês. O histórico mostra quem reportou.
- **Cadastros** – áreas em árvore (cada área pode ter uma área mãe, ex.: Saúde dentro de SMS), obras (com período de início e fim) e a equipe da sede. Antes: cadastro de áreas e de pessoas (nome, cargo e uma ou mais áreas).
  Essas pessoas são as responsáveis pelas ações; não precisam ter login.
- **Atribuição** – cada ação pode ter pessoas específicas e/ou áreas inteiras (botão *+ Atribuir*).
  Filtrar por área mostra as ações marcadas para a área ou para alguém dela;
  filtrar por pessoa mostra as ações marcadas para ela ou para uma área dela.

**Passar dados antigos para a nuvem:** antes de configurar o Firebase, use **Backup** (antigo **Exportar**) no painel antigo.
Depois de logado no painel novo, use **Importar** com esse arquivo.

**Excel:** o botão **Excel** (no topo) baixa uma planilha com as abas Resumo, Ações, Mês a mês, Reportes, Reprogramações, Pessoas, Áreas e Obras. Com filtro ativo na visão geral, ele pergunta se exporta tudo ou só o filtrado.

**Backup:** o botão **Backup** baixa todos os dados em `.json` (é o arquivo que o botão Importar aceita).

**Mais de um painel:** no início do `index.html`, troque `PAINEL_ID` (ex.: `"qualidade"`, `"obras"`)
e publique em outro repositório — cada um fica separado no mesmo projeto Firebase.

**Sem Firebase:** se `apiKey` estiver como `COLE_AQUI`, o painel roda em *Modo local*
(dados só no navegador, com dados de exemplo).

## Segurança
Veja o arquivo **SEGURANCA.md** (na pasta acima): lista de acessos com níveis (administrador, editor, leitor),
lixeira, registro de alterações com desfazer, backup automático diário e proteção das contas.
**Antes de publicar o novo `firestore.rules`, faça o passo 1 do SEGURANCA.md** (liberar você como administrador).

## Custo
O plano gratuito do Firebase (Spark) cobre com folga o uso de uma equipe.
