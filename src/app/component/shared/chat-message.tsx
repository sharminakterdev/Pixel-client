"use client";

import ChatProductCard, { ChatProduct } from "./chat-product-card";

export interface ChatMessageData {
  id: string;
  role: "user" | "assistant";
  content: string;
  products?: ChatProduct[];
  welcome?: boolean;
  error?: boolean;
}

export default function ChatMessage({ message }: { message: ChatMessageData }) {
  const isUser = message.role === "user";

  return (
    <div
      className={`flex ${isUser ? "justify-end" : "justify-start"}`}
      role="listitem"
    >
      <div
        className={[
          "max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-6",
          isUser
            ? "rounded-br-sm bg-blue-600 text-white"
            : message.error
              ? "rounded-bl-sm border border-red-200 bg-red-50 text-red-700"
              : "rounded-bl-sm border bg-white text-gray-800",
        ].join(" ")}
      >
        <p className="whitespace-pre-wrap break-words">{message.content}</p>

        {!isUser && !message.error && message.products && message.products.length > 0 && (
          <div className="mt-3 space-y-2">
            {message.products.map((product) => (
              <ChatProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
