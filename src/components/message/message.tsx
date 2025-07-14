"use client";

import { useState, useRef, useEffect, KeyboardEvent } from "react";
import { MessageSquare } from "lucide-react";
import {
  AttachmentIcon,
  EmojiIcon,
  FileEmojiIcon,
  FileIcon,
  GiftIcon,
  SendIcon,
} from "@/assets/svgs";
import Image from "next/image";
// import Input from "../atoms/input";

interface Message {
  sender: string;
  avatar: string;
  text: string;
  time: string;
  fromMe: boolean;
}

export default function Message() {
  const [input, setInput] = useState<string>("");
  const [selectedUser, setSelectedUser] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState<boolean>(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "Savannah Nguyen",
      avatar: "/png/savannah.png",
      text: "Hey Angel, How are you?",
      time: "16:32",
      fromMe: false,
    },
    {
      sender: "Me",
      avatar: "/png/savannah.png",
      text: "Hey Angel, How are you?",
      time: "16:32",
      fromMe: true,
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 640);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleSendMessage = () => {
    if (!input.trim()) return;
    const now = new Date();
    const formattedTime = now.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
    setMessages((prev) => [
      ...prev,
      {
        sender: "Me",
        avatar: "/images/me.jpg",
        text: input,
        time: formattedTime,
        fromMe: true,
      },
    ]);
    setInput("");
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  // const renderAvatar = (src: string) => (
  //   <img src={src} alt="avatar" className="w-8 h-8 rounded-full object-cover" />
  // );
  const renderAvatar = (src: string) => (
    <Image
      src={src}
      alt="avatar"
      width={32}
      height={32}
      className="w-8 h-8 rounded-full object-cover"
    />
  );

  const renderMessageBubble = (msg: Message, i: number) => (
    <div
      key={i}
      className={`flex items-end ${
        msg.fromMe ? "justify-end" : "justify-start"
      }`}
    >
      {!msg.fromMe && <div className="mr-2">{renderAvatar(msg.avatar)}</div>}
      {/* <div
        className={`max-w-[70%] ${
          msg.fromMe
            ? "bg-white text-white rounded-tl-xl"
            : "bg-[#303030] text-black rounded-[0px_12px_12px_12px]"
        } rounded-lg px-4 py-2`}
      > */}
      <div
        className={`max-w-[70%] px-4 py-2 ${
          msg.fromMe
            ? "text-[#1D2739]"
            : "bg-[#303030] text-white rounded-[0px_12px_12px_12px]"
        }`}
        style={
          msg.fromMe
            ? {
                borderRadius: "32px 4px 32px 32px",
                background:
                  "linear-gradient(90deg, #70602C 0%, #D2BF91 50%, #70602C 100%)",
              }
            : undefined
        }
      >
        <div className="flex items-center gap-2 text-sm">
          <span className="break-words">{msg.text}</span>
          <span
            className={`text-xs ${
              msg.fromMe ? "text-[#1D2739]" : "text-[#999]"
            } whitespace-nowrap`}
          >
            {msg.time}
          </span>
        </div>
      </div>
      {msg.fromMe && <div className="ml-2">{renderAvatar(msg.avatar)}</div>}
    </div>
  );

  return (
    <div className="px-3 md:px-3">
      <h2 className="text-2xl font-semibold text-white my-6">Messages</h2>

      <div className="w-full max-w-[1128px] h-[100vh] sm:h-[600px] bg-[#202124] rounded-[12px] border border-[#202124] flex flex-col sm:flex-row overflow-hidden mx-auto">
        {(!isMobile || selectedUser === null) && (
          <div className="w-full sm:w-1/3 h-full overflow-y-auto border-b sm:border-b-0 sm:border-r border-r-[#2E2E2E] p-4 space-y-4">
            <div className="pb-1">
              <button className="flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium text-black bg-gradient-to-b from-[#70602C] via-[#D2BF91] to-[#70602C]">
                <MessageSquare size={16} />
                Start Chat
              </button>
            </div>

            <div className="border-t border-[#2E2E2E]" />

            <div className="space-y-3 mt-4">
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  onClick={() => setSelectedUser(i)}
                  className={`w-full h-[78px] px-4 rounded-md flex items-center justify-between gap-3 cursor-pointer ${
                    selectedUser === i
                      ? "bg-gradient-to-b from-[#70602C] via-[#D2BF91] to-[#70602C]"
                      : "bg-[#2A2B2E]"
                  }`}
                >
                  <div className="flex gap-3 items-center">
                    {/* <img
                      src="/png/savannah.png"
                      alt="avatar"
                      className="w-10 h-10 rounded-full object-cover"
                    /> */}
                    <Image
                      src="/png/savannah.png"
                      alt="avatar"
                      width={40}
                      height={40}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div>
                      <p
                        className={`text-base font-semibold ${
                          selectedUser == i ? "text-white" : "text-[#D1D1D1]"
                        }`}
                      >
                        Savannah Nguyen
                      </p>

                      <p
                        className={`text-sm font-light truncate w-[150px] ${
                          selectedUser == i
                            ? "text-[#585C7B]"
                            : "text-[#D1D1D1]"
                        }`}
                      >
                        Lorem ipsum dolor sit amet...
                      </p>
                    </div>
                  </div>
                  <span
                    className={`text-xs ${
                      selectedUser == i ? "text-white" : "text-gray-400"
                    }`}
                  >
                    19:28
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {(!isMobile || selectedUser !== null) && (
          <div className="w-full sm:w-2/3 flex flex-col h-full">
            {/* Header */}
            <div className="border-b border-[#2E2E2E] p-4 flex items-center gap-3 shrink-0">
              {" "}
              {isMobile && (
                <button
                  onClick={() => setSelectedUser(null)}
                  className="text-sm text-[#083344] font-medium"
                >
                  ←
                </button>
              )}
              <div className="relative w-10 h-10">
                {/* <img
                  src="/png/savannah.png"
                  alt="avatar"
                  className="w-10 h-10 rounded-full object-cover"
                /> */}
                <Image
                  src="/png/savannah.png"
                  alt="avatar"
                  width={40}
                  height={40}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-[#0EC72C] border-2 border-white rounded-full" />
              </div>
              <p className="text-lg font-medium text-[#FFFFFF]">
                Savannah Nguyen
              </p>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
              {messages.map(renderMessageBubble)}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}

            <div className="border-t border-[#2E2E2E] p-4 shrink-0 flex items-center gap-2">
              <div className="flex-1 h-auto min-h-[54px] rounded-full bg-[#3C4043] shadow-[0_2px_8px_rgba(0,0,0,0.14)] px-4 py-2 flex items-center gap-2">
                <FileIcon />

                {/* Text input */}
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Text message form MTN"
                  className="flex-1 bg-transparent border-none text-sm text-white placeholder:text-gray-400 focus:outline-none"
                />

                {/* Icons */}
                <div className="flex items-center gap-2 text-gray-300">
                  <button className="hover:text-white text-xl">
                    <EmojiIcon />
                  </button>
                  <button className="hover:text-white text-xl">
                    <FileEmojiIcon />
                  </button>
                  <button>
                    <GiftIcon />
                  </button>
                  <button className="hover:text-white text-xl">
                    <AttachmentIcon />
                  </button>
                </div>
              </div>

              {/* Send button - outside right */}
              <button
                onClick={handleSendMessage}
                className="w-12 h-12 rounded-full bg-[#2E2E2E] text-white flex flex-col items-center justify-center text-[10px] font-medium"
              >
                <SendIcon />
                <span className="text-[10px] mt-1">SMS</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
