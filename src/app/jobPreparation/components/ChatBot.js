"use client";

import React, { useEffect, useState } from "react";
import { Send } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTrigger,
} from "@/components/ui/dialog";
import Image from "next/image";
import { AiWordTranslate } from "../../../../config/AllAiModels";

const Spinner = () => (
  <div className="flex justify-center items-center">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
  </div>
);

const ChatBot = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [word, setWord] = useState("");
  const [language, setLanguage] = useState("hindi");
  const [course, setCourse] = useState("");

  useEffect(() => {
    const formDate = JSON.parse(localStorage.getItem("formDate"));
    if (formDate) {
      setLanguage(formDate.video_language);
      setCourse(formDate.topicName);
    }
  }, []);

  const handleWord = async () => {
    const prompt = `translate the word ${input} meaning from english to ${language}.include english,translated,defination.in json formate.`;
    try {
      const result = await AiWordTranslate.sendMessage(prompt);
      const responseText = await result.response.text();
      const parsedResult = JSON.parse(responseText);
      setWord(parsedResult);
      console.log(parsedResult);
      console.log(prompt);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
      setInput("");
    }
  };

  return (
    <>
      <Dialog>
        <DialogTrigger className="fixed bottom-4 right-4">
          {/* <SiChatbot size={44} title="chat here" /> */}
          <div className="relative inline-block group">
            <Image src={"/loading.gif"} alt="chat" width={80} height={80} />
            <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-1 bg-gray-800 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
              chat here
            </div>
          </div>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <div className="flex flex-col h-[500px] bg-gray-100">
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {word && (
                  <div>
                    <div>
                      <p>Definition:- {word?.hindi}</p>
                    </div>
                  </div>
                )}
                {isLoading && (
                  <div className="flex justify-start">
                    <div className="max-w-xs md:max-w-md p-3 rounded-lg bg-white">
                      <Spinner />
                    </div>
                  </div>
                )}
                {error && (
                  <div className="text-red-500 text-center">{error}</div>
                )}
              </div>
              <form className="p-4 bg-white">
                <div className="flex items-center">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Type your message..."
                    className="flex-1 p-2 border rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <button
                    type="submit"
                    onClick={() => {
                      setIsLoading(true);
                      handleWord();
                    }}
                    className="p-3 bg-blue-500 text-white rounded-r-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    disabled={isLoading}
                  >
                    <Send size={20} />
                  </button>
                </div>
              </form>
            </div>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default ChatBot;
