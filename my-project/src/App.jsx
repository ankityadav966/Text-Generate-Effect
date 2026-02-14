import React from "react";
import StreamingTextGenerate from "./StreamingTextGenerate";
import { socket } from "./socket";

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white p-6">
      <StreamingTextGenerate socket={socket} />
    </div>
  );
}
