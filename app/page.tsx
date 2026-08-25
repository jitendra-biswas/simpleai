"use client";

import { useState } from "react";
import { BsArrowUpCircleFill } from "react-icons/bs";
import { AIResponseAction } from "@/app/actions/someAction";
import ReactMarkdown from "react-markdown";

const Page = () => {
  const [input, setInput] = useState<string>("");
  const [Output, setOutput] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!input.trim()) return;
    setInput("");
    setLoading(true);
    const response = await AIResponseAction(input);
    setOutput(response);
    setLoading(false)
  };

  return (
    <div className="w-full h-screen bg-[#0F0F0F] px-20 flex flex-col items-center">
      {/* Messages */}
      <div className="relative messages w-1/2 flex-1 overflow-auto scrollbar-none">
        <div className="w-full flex flex-col gap-3 py-5">
          {loading && (
            <div className="message-container w-fit bg-[#171717] px-5 py-3 rounded-md mt-10 animate-pulse">
              AI is thinking...
            </div>
          )}

          {!loading && Output && (
            <div className="message-container w-fit bg-[#171717] px-5 py-3 rounded-md mt-10">
              AI: <ReactMarkdown>{Output}</ReactMarkdown>
            </div>
          )}
        </div>
      </div>

      {/* Prompt */}
      <div className="prompt w-full flex justify-center pt-2 pb-5">
        <div className="input-container w-1/2 h-18 bg-[#1E1F20] rounded-full px-5 flex items-center justify-between">
          <input
            onChange={(e) => setInput(e.target.value)}
            value={input}
            type="text"
            placeholder="Ask Gemini"
            className="w-full h-full outline-0 border-0"
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleSubmit();
              }
            }}
          />

          <BsArrowUpCircleFill
            className="text-3xl hover:scale-110 transition-all cursor-pointer"
            onClick={handleSubmit}
          />
        </div>
      </div>
    </div>
  );
};

export default Page;
