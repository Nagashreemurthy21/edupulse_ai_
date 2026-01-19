import { useState } from "react";
import { api } from "../api";

export default function Chatbot() {
  const [chat, setChat] = useState([]);
  const [msg, setMsg] = useState("");

  const send = async () => {
    if (!msg) return;

    const res = await api.post("/student/chat", { message: msg });

    setChat([
      ...chat,
      { type: "user", text: msg },
      { type: "bot", text: res.data.reply },
    ]);

    setMsg("");
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 flex flex-col border-l-8 border-purple-600">
      <h2 className="text-2xl font-extrabold text-gray-800 mb-4">
        🤖 AI Mental Health Support
      </h2>

      <div className="flex-1 overflow-y-auto space-y-3 mb-6">
        {chat.map((c, i) => (
          <div
            key={i}
            className={`p-3 rounded-xl text-base font-medium max-w-[85%] ${
              c.type === "user"
                ? "ml-auto bg-indigo-600 text-white"
                : "bg-gray-100 text-gray-800"
            }`}
          >
            {c.text}
          </div>
        ))}
      </div>

      <div className="flex gap-3">
        <input
          value={msg}
          onChange={(e) => setMsg(e.target.value)}
          className="flex-1 border rounded-xl px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-indigo-500"
          placeholder="Describe how you're feeling..."
        />
        <button
          onClick={send}
          className="bg-indigo-600 text-white px-6 rounded-xl font-bold hover:bg-indigo-700"
        >
          Send
        </button>
      </div>
    </div>
  );
}
