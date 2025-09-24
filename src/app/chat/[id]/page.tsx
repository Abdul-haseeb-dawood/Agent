"use client"
import { useChat } from "ai/react"
import { SendHorizonal, Trash2, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { useEffect, useRef, useState } from "react"
import type { Message } from "ai"
import { useParams, useRouter } from "next/navigation"
import Sidebar from "@/components/Sidebar"

export default function ChatPage() {
  const { id } = useParams()
  const router = useRouter()
  const chatId = id?.toString()

  const { messages, input, handleInputChange, handleSubmit, isLoading, error, setMessages } = useChat({
    initialMessages: [],
  })

  const messagesEndRef = useRef<HTMLDivElement>(null)
  const [isClient, setIsClient] = useState(false)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    setIsClient(true)
    const stored = localStorage.getItem(`chat_${chatId}`)
    if (stored) {
      try {
        const parsed: Message[] = JSON.parse(stored)
        setMessages(parsed)
      } catch {
        localStorage.removeItem(`chat_${chatId}`)
      }
    }
  }, [chatId, setMessages])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    if (!chatId || !isClient) return
    if (messages.length > 0) {
      localStorage.setItem(`chat_${chatId}`, JSON.stringify(messages))
      const firstUserMsg = messages.find((m) => m.role === "user")
      if (firstUserMsg) {
        const title = firstUserMsg.content.slice(0, 30)
        const stored = localStorage.getItem("chat_list")
        const chats = stored ? JSON.parse(stored) : []
        const exists = chats.find((c: any) => c.id === chatId)
        if (!exists) {
          chats.unshift({ id: chatId, title })
          localStorage.setItem("chat_list", JSON.stringify(chats.slice(0, 10)))
        }
      }
    } else {
      localStorage.removeItem(`chat_${chatId}`)
    }
  }, [messages, chatId, isClient])

  const clearChat = () => {
    setMessages([])
    localStorage.removeItem(`chat_${chatId}`)
    const stored = localStorage.getItem("chat_list")
    if (stored) {
      const chats = JSON.parse(stored)
      const updated = chats.filter((chat: any) => chat.id !== chatId)
      localStorage.setItem("chat_list", JSON.stringify(updated))
    }
    const newId = Date.now().toString()
    router.push(`/chat/${newId}`)
  }

  return (
    <div className="h-screen bg-black overflow-hidden">
      <div className="flex h-full">
        <Sidebar />

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col bg-gradient-to-br from-black via-gray-950 to-black">        

          {/* Chat Container */}
          <div className="flex-1 ">
            <div className="h-full bg-gray-950/50 backdrop-blur-xl border border-gray-800 shadow-2xl shadow-cyan-500/10 relative overflow-hidden flex flex-col">
              {/* Animated Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-purple-500/5"></div>
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 animate-pulse"></div>

              {/* Chat Header */}
              <div className="flex-shrink-0 relative flex items-center justify-between p-4 border-b border-gray-800/50">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="w-3 h-3 bg-green-400 rounded-full animate-ping absolute"></div>
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  </div>
                  <span className="text-white font-bold text-sm sm:text-lg">Neural Network Active</span>
                </div>
                <Button
                  className="group relative bg-red-900/30 hover:bg-red-800/50 text-red-400 border border-red-800/50 hover:border-red-600 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-red-500/25 text-xs sm:text-sm"
                  variant="outline"
                  onClick={clearChat}
                  disabled={messages.length === 0}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-red-600/20 to-red-800/20 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <Trash2 className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2 group-hover:animate-bounce" />
                  <span className="relative hidden sm:inline">Terminate Session</span>
                  <span className="relative sm:hidden">Clear</span>
                </Button>
              </div>

              {/* Messages Area */}
              <CardContent className="flex-1 p-0 overflow-hidden min-h-0">
                <ScrollArea className="h-full">
                  <div className="">
                    {/* Empty State */}
                    {messages.length === 0 && (
                      <div className="flex flex-col items-center justify-center h-full min-h-[400px] text-center">
                        <div className="relative group ">
                          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full blur-xl opacity-30 group-hover:opacity-50 animate-pulse"></div>
                            <div
                              className=" flex items-center justify-center text-2xl sm:text-4xl font-serif font-extrabold text-cyan-400 ">
                              👁️ Welcome To Intellexa 👁️
                            </div>
                        </div>
                      </div>
                    )}

                    {/* Messages */}
                    {messages.map((m, index) => (
                      <div
                        key={m.id}
                        className={`flex items-start gap-3 sm:gap-4 animate-in slide-in-from-bottom-4 duration-700 ${
                          m.role === "user" ? "justify-end" : ""
                        }`}
                        style={{ animationDelay: `${index * 150}ms` }}
                      >
                        {m.role === "assistant" && (
                          <div className="relative group flex-shrink-0">
                            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full blur-md opacity-50 group-hover:opacity-75 animate-pulse"></div>
                            <Avatar className="relative w-8 h-8 sm:w-10 sm:h-10 border-2 border-cyan-500/50 shadow-lg ml-2 mt-2 shadow-cyan-500/25">
                              <AvatarFallback className="bg-gradient-to-r from-gray-900 to-black text-cyan-400 font-bold text-xs sm:text-sm">
                                👁️
                              </AvatarFallback>
                            </Avatar>
                          </div>
                        )}

                        <div
                          className={`group max-w-[85%] sm:max-w-[75%] p-3 sm:p-4 rounded-2xl shadow-2xl transition-all duration-300 hover:scale-[1.02] ${
                            m.role === "user"
                              ? "bg-gradient-to-r from-cyan-600 to-purple-700 text-white rounded-br-md border border-cyan-500/30 shadow-cyan-500/25"
                              : "bg-gradient-to-r from-gray-900 to-gray-800 border border-gray-700 text-gray-100 rounded-bl-md shadow-purple-500/10"
                          }`}
                        >
                          <p className="text-xs sm:text-sm leading-relaxed whitespace-pre-wrap font-medium">
                            {m.content}
                          </p>
                          <div
                            className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-300 ${
                              m.role === "user"
                                ? "bg-gradient-to-r from-cyan-400 to-purple-500"
                                : "bg-gradient-to-r from-gray-600 to-gray-500"
                            }`}
                          ></div>
                        </div>

                        {m.role === "user" && (
                          <div className="relative group flex-shrink-0">
                            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-600 rounded-full blur-md opacity-50 group-hover:opacity-75 animate-pulse"></div>
                            <Avatar className="relative w-8 h-8 sm:w-10 sm:h-10 border-2 border-blue-500/50 ml-2 mt-2  shadow-lg shadow-blue-500/25">
                              <AvatarFallback className="bg-gradient-to-r from-gray-900 to-black text-blue-400 font-bold text-xs sm:text-sm">
                                You
                              </AvatarFallback>
                            </Avatar>
                          </div>
                        )}
                      </div>
                    ))}

                    {/* Loading State */}
                    {isLoading && (
                      <div className="flex items-start gap-3 sm:gap-4 animate-in slide-in-from-bottom-4">
                        <div className="relative group flex-shrink-0">
                          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full blur-md opacity-50 animate-pulse"></div>
                          <Avatar className="relative w-8 h-8 sm:w-10 sm:h-10 border-2 border-cyan-500/50 shadow-lg shadow-cyan-500/25">
                            <AvatarFallback className="bg-gradient-to-r from-gray-900 to-black text-cyan-400 font-bold text-xs sm:text-sm">
                              AI
                            </AvatarFallback>
                          </Avatar>
                        </div>
                        <div className="max-w-[75%] p-3 sm:p-4 rounded-2xl bg-gradient-to-r from-gray-900 to-gray-800 border border-gray-700 text-gray-100 rounded-bl-md shadow-2xl shadow-purple-500/10">
                          <div className="flex items-center gap-2 sm:gap-3">
                            <div className="flex gap-1">
                              <div className="w-2 h-2 sm:w-3 sm:h-3 bg-cyan-400 rounded-full animate-bounce"></div>
                              <div
                                className="w-2 h-2 sm:w-3 sm:h-3 bg-purple-400 rounded-full animate-bounce"
                                style={{ animationDelay: "0.1s" }}
                              ></div>
                              <div
                                className="w-2 h-2 sm:w-3 sm:h-3 bg-pink-400 rounded-full animate-bounce"
                                style={{ animationDelay: "0.2s" }}
                              ></div>
                            </div>
                            <span className="text-xs sm:text-sm text-gray-300 font-medium">Neural processing...</span>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Error State */}
                    {error && (
                      <div className="p-3 sm:p-4 rounded-xl bg-gradient-to-r from-red-900/50 to-red-800/50 border border-red-700/50 text-red-300 shadow-lg shadow-red-500/25 animate-pulse">
                        <p className="text-xs sm:text-sm font-medium">System Error: {error.message}</p>
                      </div>
                    )}

                    <div ref={messagesEndRef} />
                  </div>
                </ScrollArea>
              </CardContent>

              {/* Input Area */}
              <div className="flex-shrink-0 relative border-t border-gray-800/50  bg-gray-950/30">
                <form onSubmit={handleSubmit} className="flex w-full p-3 gap-2 sm:gap-3">
                  <div className="flex-1 relative group">
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-xl blur opacity-0 group-focus-within:opacity-100 transition-opacity duration-300"></div>
                    <Input
                      className="relative bg-gray-900/50 backdrop-blur-sm border border-gray-700 text-white placeholder:text-gray-500 h-10 sm:h-12 rounded-xl focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all duration-300 text-sm sm:text-base font-medium"
                      value={input}
                      placeholder="Enter your neural command..."
                      onChange={handleInputChange}
                      disabled={isLoading}
                      aria-label="Chat input"
                    />
                  </div>
                  <Button
                    type="submit"
                    disabled={isLoading || !input.trim()}
                    className="group relative h-10 sm:h-12 px-3 sm:px-6 bg-gradient-to-r from-cyan-600 to-purple-700 hover:from-cyan-500 hover:to-purple-600 text-white border-0 rounded-xl shadow-lg hover:shadow-2xl hover:shadow-cyan-500/25 transition-all duration-300 disabled:opacity-50 hover:scale-105 active:scale-95"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-xl opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                    <SendHorizonal className="relative h-4 w-4 sm:h-5 sm:w-5 group-hover:animate-pulse" />
                    <span className="sr-only">Send message</span>
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
