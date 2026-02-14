import React, { useEffect, useState } from "react";

export default function StreamingTextGenerate({ socket }) {
  const [text, setText] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);

  useEffect(() => {
    if (!socket) return;

    socket.connect();

    // ✅ page load pe auto start
    socket.emit("chat:auto");

    socket.on("llm_start", () => {
      setText("");
      setIsStreaming(true);
    });

    socket.on("llm_chunk", (chunk) => {
      setText((prev) => prev + chunk);
    });

    socket.on("llm_done", () => {
      setIsStreaming(false);
    });

    return () => {
      socket.off("llm_start");
      socket.off("llm_chunk");
      socket.off("llm_done");
      socket.disconnect();
    };
  }, [socket]);

  return (
    <div className="w-full max-w-3xl mx-auto bg-zinc-900 border border-zinc-700 rounded-xl p-5">
      <h1 className="text-xl font-bold mb-3">Auto Streaming Text</h1>

      <p className="whitespace-pre-wrap leading-relaxed text-white/90 text-lg">
        {text}
        {isStreaming ? (
          <span className="inline-block ml-1 animate-pulse text-white/70">
            ▋
          </span>
        ) : null}
      </p>
    </div>
  );
}
