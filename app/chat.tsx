"use client";
import { useState, useEffect } from "react";
import { createClient } from "@supabase/supabase-js";

// --- CONFIGURAÇÃO COM AS SUAS CHAVES REAIS ---
const supabaseUrl = 'https://udiynkaalnjrnsjgnnjd.supabase.co'; 
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVkaXlua2FhbG5qcm5zamdubmpkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY0MzE1MjIsImV4cCI6MjA5MjAwNzUyMn0.YbQtI8pu2Vqy-Dy9mXh4H4cSUqt1ijHi_6zE6TUWhw8';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

export default function ChatWindow({ username }: { username: string }) {
  const [message, setMessage] = useState("");
  const [chatList, setChatList] = useState<any[]>([]);

  useEffect(() => {
    // 1. Carregar mensagens enviadas anteriormente
    const fetchMessages = async () => {
      const { data, error } = await supabase
        .from('mensagens')
        .select('*')
        .order('created_at', { ascending: true });
      
      if (!error && data) {
        setChatList(data);
      }
    };

    fetchMessages();

    // 2. Ouvir novas mensagens em tempo real
    const channel = supabase
      .channel('chat_geral')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'mensagens' },
        (payload) => {
          setChatList((prev) => [...prev, payload.new]);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  // 3. Função para enviar a mensagem para o banco de dados
  const sendMessage = async () => {
    if (message.trim() === "") return;

    const { error } = await supabase
      .from('mensagens')
      .insert([
        { 
          user: username, 
          text: message 
        }
      ]);

    if (error) {
      console.error("Erro ao enviar:", error.message);
    } else {
      setMessage(""); // Limpa o campo de texto
    }
  };

  return (
    <div className="flex flex-col h-screen max-w-2xl mx-auto p-4 bg-white shadow-xl border text-black">
      <div className="bg-blue-600 p-4 rounded-t-lg text-white font-bold flex justify-between items-center">
        <span>Chat: {username}</span>
        <span className="text-[10px] bg-blue-800 px-2 py-1 rounded">SUPABASE REALTIME</span>
      </div>

      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3 bg-gray-50">
        {chatList.map((msg, index) => (
          <div 
            key={msg.id || index} 
            className={`p-3 rounded-lg max-w-[75%] ${
              msg.user === username 
                ? "bg-blue-500 text-white self-end rounded-br-none" 
                : "bg-white text-black self-start border rounded-bl-none shadow-sm"
            }`}
          >
            <p className="text-[10px] uppercase font-bold opacity-70">{msg.user}</p>
            <p className="break-words">{msg.text}</p>
          </div>
        ))}
      </div>

      <div className="flex p-4 border-t bg-white gap-2">
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          placeholder="Escreva uma mensagem..."
          className="flex-1 border p-2 rounded-md outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button 
          onClick={sendMessage}
          className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors"
        >
          Enviar
        </button>
      </div>
    </div>
  );
}