import React, { useState } from "react";
import { socket } from "./socket";
import StreamingTextGenerate from "./StreamingTextGenerate";

export default function App() {
  const [prompt, setPrompt] = useState("");
  const [msgId, setMsgId] = useState(0);

  const sendPrompt = () => {
    socket.emit("chat:send", { prompt });
    setMsgId((prev) => prev + 1); // 👈 reset streaming component
  };

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <div className="flex gap-2 mb-6">
        <input
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          className="flex-1 p-3 rounded bg-zinc-900 border border-zinc-700"
          placeholder="Type prompt..."
        />
        <button
          onClick={sendPrompt}
          className="px-5 py-3 rounded bg-blue-600"
        >
          Send
        </button>
      </div>

      {/* 👇 key change = reset */}
      <StreamingTextGenerate key={msgId} socket={socket} />
    </div>
  );
}
