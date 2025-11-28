// 📌 QUESTÃO 1 - Importações do Firebase// Importe as funções necessárias do Firebase SDK// initializeApp: inicializa a conexão com o Firebase// getAuth: retorna a instância de autenticação


// 📌 QUESTÃO 2 - Configuração do Firebase// COLE AQUI o objeto firebaseConfig que você copiou do console do Firebase (Etapa 2.2)// Este objeto contém as credenciais que conectam seu app ao projeto Firebase


// 📌 QUESTÃO 3 - Inicializar Firebase// Inicializa a conexão com o Firebase usando as configurações acima// Isso cria a "ponte" entre seu app e os serviços do Firebase


// 📌 QUESTÃO 4 - Obter instância de Autenticação// Cria e exporta a instância de autenticação que usaremos em todo o app// Esta constante 'auth' será importada em outras telas para fazer login, logout, etc.
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
const firebaseConfig = {
  apiKey: "AIzaSyAoLRfq5Wa67y5WsXkycWkI89e-WdINEDw",
  authDomain: "ifes-1eb6f.firebaseapp.com",
  projectId: "ifes-1eb6f",
  storageBucket: "ifes-1eb6f.firebasestorage.app",
  messagingSenderId: "472773549972",
  appId: "1:472773549972:web:82c532f81631c473297981",
  measurementId: "G-E1H01XQCR1"
};
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
