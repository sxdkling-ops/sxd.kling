import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send } from "lucide-react";

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hi 👋 I'm Salam's AI assistant. Ask me about his projects, skills, or experience!",
    },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const updatedMessages = [
      ...messages,
      { role: "user", content: input },
    ];

    setMessages(updatedMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(
        "https://salam-portfolio-backend.vercel.app/api/chat",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ messages: updatedMessages }),
        }
      );

      if (!res.ok) {
        throw new Error("Server error");
      }

      const data = await res.json();

      setMessages([
        ...updatedMessages,
        { role: "assistant", content: data.reply || "No response." },
      ]);
    } catch (error) {
      console.error("Chat error:", error);
      setMessages([
        ...updatedMessages,
        {
          role: "assistant",
          content: "⚠️ Unable to reach AI server. Please try again.",
        },
      ]);
    }

    setLoading(false);
  };

  return (
    <>
      {/* Floating Button */}
      <div className="fixed bottom-8 right-8 z-50">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-14 h-14 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-xl"
        >
          {isOpen ? <X /> : <MessageCircle />}
        </button>
      </div>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-24 right-8 w-80 h-96 bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl flex flex-col z-50"
          >
            <div className="p-4 border-b border-slate-700 font-semibold">
              Salam AI Assistant
            </div>

            <div className="flex-1 p-4 overflow-y-auto space-y-3 text-sm">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`p-2 rounded-lg ${
                    msg.role === "user"
                      ? "bg-blue-600 text-white ml-auto"
                      : "bg-slate-800 text-slate-200"
                  }`}
                >
                  <div className="whitespace-pre-line">
                    {msg.content}
                  </div>
                </div>
              ))}

              {loading && (
                <div className="text-slate-400 text-xs">
                  Thinking...
                </div>
              )}
            </div>

            <div className="p-3 border-t border-slate-700 flex gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about Salam..."
                className="flex-1 bg-slate-800 p-2 rounded-lg text-sm outline-none"
                onKeyDown={(e) =>
                  e.key === "Enter" && !loading && sendMessage()
                }
                disabled={loading}
              />
              <button
                onClick={sendMessage}
                className="bg-blue-600 p-2 rounded-lg text-white"
                disabled={loading}
              >
                <Send size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
