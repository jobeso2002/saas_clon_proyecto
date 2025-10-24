import { MessagesProps } from "./Messages.types";

export default function Messages(props: MessagesProps) {
  const { messages } = props;

  return (
    <div
      className="mt-6 w-full flex justify-center"
    >
      <div
        className="overflow-y-auto scrollbar-none h-[450px] w-full max-w-4xl 
        px-8 py-6 bg-white/20 backdrop-blur-md border border-gray-300 
        rounded-2xl shadow-lg space-y-4 transition-all duration-300"
      >
        <h2 className="text-2xl font-semibold mb-4 text-center text-white">
          Transcripción
        </h2>

        <div className="space-y-4">
          {messages.length === 0 && (
            <p className="text-center text-gray-200 italic">
              Aún no hay mensajes en la transcripción...
            </p>
          )}

          {messages.map((message, key) => {
            const isAssistant = message.role === "assistant";

            return (
              <div
                key={key}
                className={`flex ${
                  isAssistant ? "justify-start" : "justify-end"
                }`}
              >
                <div
                  className={`max-w-[75%] px-4 py-3 rounded-2xl shadow-md text-sm whitespace-pre-wrap ${
                    isAssistant
                      ? "bg-violet-300 text-left"
                      : "bg-emerald-300 text-right"
                  }`}
                >
                  <span className="block font-semibold mb-1 text-xs text-gray-700 uppercase tracking-wide">
                    {isAssistant ? "Recruiter" : "José Alfredo"}
                  </span>
                  <span className="text-gray-800">{message.content}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
