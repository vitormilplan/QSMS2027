# Segurança do Painel de Avanço · MILPLAN

O que cada camada protege:

| Risco | Proteção |
|---|---|
| Alguém de fora ver ou mexer nos dados | Só entra quem estiver na lista **Acessos** (aba Administração). Ter login não basta. |
| Alguém criar uma conta sozinho | Quem cria conta pela página precisa **confirmar o e-mail** e esperar a **aprovação** de um administrador. Até lá não vê nenhum dado. |
| Excluir algo sem querer, ou de propósito | Excluir no painel só manda o item para a **Lixeira**. Só o administrador restaura ou apaga de vez. |
| Alterar dados de forma errada | O **Registro de alterações** guarda quem mudou, quando e a versão anterior. O administrador pode **Desfazer**. Ninguém consegue apagar esse registro, nem o administrador. |
| Perder tudo (banco apagado, erro grave) | **Backup automático diário** num repositório privado do GitHub, mais o botão **Exportar** para backups manuais. |
| O site sumir | O site é só o arquivo `index.html` no GitHub. Guarde uma cópia (este zip) e proteja a conta do GitHub (passo 6). |
| Uma pessoa ser a única com acesso | Tenha **dois administradores** no painel e **dois proprietários** no Firebase (passo 6). |

Níveis de acesso:
- **Administrador**: faz tudo (libera acessos, restaura, apaga de vez, importa, desfaz).
- **Editor**: cadastra, edita, reporta e envia para a lixeira. Não apaga de vez nem restaura.
- **Leitor**: só visualiza.
- **Obra**: vê só a própria obra (todas as áreas dela) e não lê nada da sede. Lança avanço só na própria área e nas áreas abaixo dela. A obra de cada pessoa é definida (e trocada) pelo administrador em Administração → Acessos.

---

## Faça nesta ordem (≈ 20 minutos)

### Passo 1: Liberar você mesmo como administrador (ANTES das regras)
As novas regras só deixam entrar quem está na lista. Se você publicar as regras antes deste passo, fica trancado do lado de fora.

1. Firebase → **Bancos de dados e armazenamento → Firestore → aba Dados**.
2. Clique em **+ Iniciar coleção**.
3. Em **ID da coleção**, digite `acessos` e clique em Avançar.
4. Em **ID do documento**, digite **seu e-mail de login, todo em minúsculas** (ex.: `vitor@milplan.com.br`).
5. Adicione um campo: nome `papel`, tipo **string**, valor `admin`.
6. Clique em **Salvar**.

### Passo 2: Publicar as novas regras
1. Firestore → aba **Regras**.
2. Apague tudo e cole o conteúdo do arquivo `painel-avanco-milplan/firestore.rules`.
3. Clique em **Publicar**. Se aparecer erro de sintaxe, não publique e me mande o print.

**Teste rápido no Playground de regras** (botão na mesma tela):
- Tipo **get**, caminho `paineis/principal/acoes/teste`, **Autenticado** marcado, e-mail **qualquer um que não esteja na lista** → deve dar **Negado**.
- Mesmo teste com o **seu** e-mail → deve dar **Permitido**.

### Passo 3: Atualizar o site e liberar a equipe
1. No GitHub, troque o `index.html` pelo novo (o mesmo procedimento de antes) e aperte Ctrl + Shift + R.
2. Entre no painel. Deve aparecer a aba **Administração** e o selo **Administrador** no topo.
3. Em **Administração → Acessos**, libere o e-mail de cada pessoa e escolha o nível.
   O login (e-mail e senha) de cada pessoa continua sendo criado em **Authentication → Usuários**.
4. Libere **mais um administrador** de confiança.

Quem tiver login mas não estiver na lista vê a tela "Acesso ainda não liberado".

### Passo 4: Configurar a criação de contas
Em **Segurança → Authentication → Configurações → Ações do usuário**:
1. **Ativar criação (inscrição)**:
   - **marcado** se você quer que as pessoas criem a conta pela página (botão "Criar conta" na tela de login);
   - **desmarcado** se só você vai criar os logins pelo console (o botão "Criar conta" passa a mostrar um aviso).
2. **Ativar exclusão**: deixe **desmarcado** (ninguém apaga a própria conta pelo site).
2. **Proteção contra enumeração de e-mails**: deixe **ativada**.
3. **Política de senha**: se aparecer, exija pelo menos 8 caracteres com letras e números.

(Os nomes das opções podem variar um pouco. Se alguma não aparecer, tudo bem: a lista de acessos do passo 1 já impede a entrada de quem não foi liberado.)

### Cadastro pela página: como funciona
1. A pessoa clica em **Criar conta** e preenche nome, e-mail, senha, cargo e área (a lista de áreas vem do painel).
2. O Firebase envia um **e-mail de confirmação**. Ela clica no link e depois em **Já confirmei**.
3. A solicitação aparece para os administradores na aba **Administração → Acessos** (a aba ganha um ponto amarelo).
4. Você escolhe o nível e clica em **Aprovar**. Com "cadastrar em Pessoas" marcado, ela já entra na aba Pessoas com cargo e área.
5. O painel da pessoa abre sozinho, na mesma tela.

Proteções: a solicitação só pode ser criada **depois** de confirmar o e-mail e **só para o próprio e-mail**. Ninguém consegue se aprovar.
Antes de ser aprovada, a única informação visível é a **lista de nomes das áreas** (para o formulário).
Se recusar alguém e quiser bloquear o login de vez, desative ou exclua a conta em **Authentication → Usuários**.

### E-mails que não chegam (confirmação e "Esqueci minha senha")
O remetente é o padrão do Firebase: **noreply@qsms-2027.firebaseapp.com**. Confira nesta ordem:
1. **Spam / lixo eletrônico** e, em e-mail corporativo (Outlook / Microsoft 365), a **quarentena**. O TI pode liberar o remetente acima.
2. **O e-mail existe em Authentication → Usuários?** Por segurança, o Firebase **não avisa** quando o e-mail não tem login: a tela diz que enviou, mas nada é enviado. Confira a grafia exata.
3. **Teste pelo console:** em Authentication → Usuários, clique nos três pontinhos do usuário → **Redefinir senha**. Se esse e-mail também não chegar, o problema é na entrega (spam ou bloqueio do servidor de e-mail), não no painel.
4. **Teste com um Gmail pessoal.** Se no Gmail chega e no e-mail da empresa não, é o filtro da empresa: peça ao TI para liberar `noreply@qsms-2027.firebaseapp.com`.
5. **Modelos:** em Authentication → **Modelos**, confira se os modelos "Redefinição de senha" e "Verificação de endereço de e-mail" estão normais. Ali também dá para mudar o **nome do remetente** (ex.: "Painel MILPLAN") e o **responder para**.
6. Se o problema for o filtro da empresa, a solução definitiva é enviar com o domínio da MILPLAN (Modelos → editar → **personalizar domínio**, com registros de DNS feitos pelo TI).

### Passo 5: Backup automático diário (gratuito)
O backup nativo do Firestore só existe no plano pago (Blaze). Este caminho é gratuito: todo dia, às 3h da manhã, o GitHub copia todos os dados para um repositório **privado** seu.

**5.1 Gerar a chave de acesso do backup**
1. Firebase → engrenagem → **Configurações do projeto → Contas de serviço**.
2. Clique em **Gerar nova chave privada** e confirme. Um arquivo `.json` é baixado.
3. ⚠️ Essa chave dá acesso total ao banco. **Nunca** coloque esse arquivo no repositório do site, não mande por e-mail nem cole em chats (nem aqui).

**5.2 Criar o repositório privado**
1. GitHub → **New repository** → nome `painel-backup` → marque **Private** → Create.
2. Clique em **uploading an existing file** e envie, da pasta `backup-automatico`, os arquivos `package.json`, `backup.mjs` e `.gitignore`. Depois clique em Commit.
3. Clique em **Add file → Create new file**. No nome, digite exatamente `.github/workflows/backup.yml`.
   Cole o conteúdo do arquivo `backup-automatico/.github/workflows/backup.yml` e clique em Commit.

**5.3 Guardar a chave como segredo**
1. No repositório `painel-backup`: **Settings → Secrets and variables → Actions → New repository secret**.
2. Em Name, digite `FIREBASE_SERVICE_ACCOUNT`. Em Secret, cole **todo o conteúdo** do arquivo `.json` do passo 5.1 (abra com o Bloco de Notas). Clique em **Add secret**.
3. Apague o arquivo `.json` do computador (ou guarde num cofre de senhas da empresa).

**5.4 Testar**
1. Aba **Actions → Backup diário do painel → Run workflow**.
2. Em cerca de 1 minuto deve aparecer ✅ e uma pasta `backups/` no repositório, com:
   - `principal-ultimo.json`: o backup mais recente, no formato do botão Importar;
   - `historico/AAAA-MM-DD-principal.json`: uma cópia por dia;
   - `completo-ultimo.json`: tudo, incluindo acessos e o registro de alterações.

**Para restaurar:** baixe o arquivo desejado do repositório e, no painel, como administrador, clique em **Importar**. Antes de substituir os dados, o painel baixa automaticamente um backup do estado atual.

### Passo 6: Proteger as contas que mantêm tudo no ar
1. **Google** (dono do Firebase): ative a **verificação em duas etapas** em myaccount.google.com → Segurança.
2. **GitHub** (dono do site e do backup): ative o **2FA** em Settings → Password and authentication.
3. **Segundo proprietário no Firebase**: Configurações do projeto → **Usuários e permissões** → Adicionar membro → função **Proprietário** (alguém de confiança da empresa). Assim o projeto não depende de uma conta só.
4. **Não adicione colaboradores** no repositório do site sem necessidade. Quem tem acesso ao repositório consegue mudar o site.
5. Guarde **este zip** no drive da empresa. Com ele, o site pode ser republicado em minutos.

---

## Perguntas comuns

**Alguém consegue derrubar o site?**
O site fica no GitHub Pages e os dados no Firebase (Google). Ninguém consegue alterar o site sem a conta do GitHub, nem os dados sem estar na lista de acessos.
No plano gratuito há um limite diário (50 mil leituras e 20 mil gravações). Se for ultrapassado, o painel para de carregar até o dia seguinte, mas **não há cobrança e nada é perdido**. Com a equipe usando normalmente, isso fica muito longe do limite.

**Qualquer pessoa pode criar conta na página?**
Pode criar o login, mas não vê nada: precisa confirmar o e-mail e ser aprovada por um administrador. Contas recusadas ou suspeitas podem ser desativadas em Authentication → Usuários.

**E se um editor apagar tudo?**
Tudo vai para a Lixeira, e o administrador restaura. O editor não consegue apagar de vez nem mexer no registro de alterações.

**E se o administrador errar?**
Desfaça pelo Registro de alterações ou restaure o backup do dia anterior.

**O que este esquema não cobre?**
- Alguém que descubra a **senha de um administrador**. Use senhas fortes, não compartilhe logins e remova da lista quem sair da equipe.
- A **chave do backup** vazada (passo 5.1). Se isso acontecer, apague a chave em Contas de serviço e gere outra.
