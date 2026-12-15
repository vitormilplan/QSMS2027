// ===================================================================
//  Configuração do Firebase
//  Cole aqui o objeto firebaseConfig do seu projeto
//  (Console do Firebase → Configurações do projeto → Seus apps → Web).
//  Enquanto estiver com "COLE_AQUI", o painel funciona em MODO LOCAL
//  (dados salvos só no navegador).
// ===================================================================
window.FIREBASE_CONFIG = {
  apiKey: "COLE_AQUI",
  authDomain: "seu-projeto.firebaseapp.com",
  projectId: "seu-projeto",
  storageBucket: "seu-projeto.appspot.com",
  messagingSenderId: "000000000000",
  appId: "1:000000000000:web:0000000000000000"
};

// Nome do painel no banco. Troque se quiser ter mais de um painel
// (ex.: um por área) usando o mesmo projeto Firebase.
window.PAINEL_ID = "principal";
