// Backup do Firestore do Painel de Avanço MILPLAN.
// Roda no GitHub Actions (ver .github/workflows/backup.yml) usando a chave
// da conta de serviço guardada no segredo FIREBASE_SERVICE_ACCOUNT.
import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import fs from 'node:fs';

const chave = process.env.FIREBASE_SERVICE_ACCOUNT;
if (!chave) { console.error('Segredo FIREBASE_SERVICE_ACCOUNT não configurado.'); process.exit(1); }
const conta = JSON.parse(chave);
initializeApp({ credential: cert(conta) });
const db = getFirestore();

const agora = new Date();
const dia = agora.toISOString().slice(0, 10);
fs.mkdirSync('backups/historico', { recursive: true });

const completo = { geradoEm: agora.toISOString(), projeto: conta.project_id, acessos: {}, paineis: {} };

for (const d of (await db.collection('acessos').get()).docs) completo.acessos[d.id] = d.data();

let total = 0;
for (const painelRef of await db.collection('paineis').listDocuments()) {
  const snap = await painelRef.get();
  const painel = { config: snap.exists ? snap.data() : {} };
  for (const col of await painelRef.listCollections()) {
    painel[col.id] = (await col.get()).docs.map(d => d.data());
    if (col.id !== 'log') total += painel[col.id].length;
  }
  completo.paineis[painelRef.id] = painel;

  // Mesmo formato do botão "Importar" do painel (para restaurar pelo próprio painel)
  const paraImportar = {
    titulo: painel.config.titulo, ano: painel.config.ano, exportadoEm: agora.toISOString(), exportadoPor: 'backup-automatico',
    setores: painel.setores || [], pessoas: painel.pessoas || [], acoes: painel.acoes || [], reportes: painel.reportes || []
  };
  fs.writeFileSync(`backups/${painelRef.id}-ultimo.json`, JSON.stringify(paraImportar, null, 2));
  fs.writeFileSync(`backups/historico/${dia}-${painelRef.id}.json`, JSON.stringify(paraImportar));
}

fs.writeFileSync('backups/completo-ultimo.json', JSON.stringify(completo, null, 2));
console.log(`Backup ${dia}: ${Object.keys(completo.paineis).length} painel(is), ${total} registros, ${Object.keys(completo.acessos).length} acessos.`);
