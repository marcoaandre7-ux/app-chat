"use client";
import { useState } from "react";
// Importamos o componente de chat que está no arquivo chat.tsx
import ChatWindow from "./chat"; 

export default function Home() {
  // Estado para controlar se o usuário já "logou" (digitou o nome)
  const [user, setUser] = useState<string | null>(null);
  // Estado temporário para o que está sendo digitado no input
  const [tempName, setTempName] = useState("");

  // 1. Se o usuário ainda não definiu um nome, mostramos a Tela de Login
  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 text-black p-4">
        <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-md border border-gray-200">
          <div className="flex flex-col items-center mb-6">
            <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mb-4 shadow-lg">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
              </svg>
            </div>
            <h1 className="text-3xl font-extrabold text-gray-800">Webchat</h1>
            <p className="text-gray-500 mt-2">Digite seu nome para começar</p>
          </div>

          <div className="space-y-4">
            <input 
              type="text" 
              placeholder="Como quer ser chamado?" 
              className="w-full border-2 border-gray-200 p-3 rounded-lg outline-none focus:border-blue-500 transition-colors text-lg"
              value={tempName}
              onChange={(e) => setTempName(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && tempName.trim() && setUser(tempName)}
            />
            
            <button 
              onClick={() => tempName.trim() && setUser(tempName)}
              disabled={!tempName.trim()}
              className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition-all active:scale-95 disabled:bg-gray-400 disabled:cursor-not-allowed shadow-md"
            >
              Entrar no Chat
            </button>
          </div>
          
          <p className="text-center text-xs text-gray-400 mt-6 uppercase tracking-widest">
            Powered by Supabase Realtime
          </p>
        </div>
      </div>
    );
  }

  // 2. Se o usuário já existe (clicou em entrar), carregamos o Chat
  return <ChatWindow username={user} />;
}