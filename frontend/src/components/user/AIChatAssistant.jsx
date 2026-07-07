import { useState } from "react";
import { sendMessage } from "../../services/chatbotService";

function AIChatAssistant() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "👋 Hi! I'm your StreamFlix AI Assistant.\nHow can I help you today?",
    },
  ]);

  const handleSend = async () => {
    if (!message.trim()) return;

    const userMessage = {
      sender: "user",
      text: message,
    };

    setMessages((prev) => [...prev, userMessage]);

    try {
      const data = await sendMessage(message);

      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: data.reply,
        },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: "❌ Something went wrong.",
        },
      ]);
    }

    setMessage("");
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 bg-red-600 hover:bg-red-700 text-white rounded-full w-16 h-16 text-3xl shadow-lg z-50"
      >
        💬
      </button>

      {open && (
        <div className="fixed bottom-24 right-6 w-96 bg-zinc-900 rounded-xl shadow-2xl overflow-hidden z-50">

          <div className="bg-red-600 text-white p-4 text-xl font-bold">
            🤖 StreamFlix AI
          </div>

          <div className="h-96 overflow-y-auto p-4 space-y-3">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`p-3 rounded-lg whitespace-pre-line ${
                  msg.sender === "user"
                    ? "bg-red-600 text-white ml-12"
                    : "bg-zinc-800 text-white mr-12"
                }`}
              >
                {msg.text}
              </div>
            ))}
          </div>

          <div className="flex border-t border-zinc-700">
            <input
              type="text"
              placeholder="Ask anything..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleSend();
                }
              }}
              className="flex-1 bg-zinc-800 text-white p-4 outline-none"
            />

            <button
              onClick={handleSend}
              className="bg-red-600 hover:bg-red-700 px-6 text-white"
            >
              Send
            </button>
          </div>

        </div>
      )}
    </>
  );
}

export default AIChatAssistant;