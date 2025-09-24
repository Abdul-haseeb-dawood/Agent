"use client"
import Link from "next/link"
import type React from "react"
import { useEffect, useState } from "react"
import { usePathname, useRouter } from "next/navigation"
import { Menu, X, Plus, MessageCircle, Trash2, Zap, Activity } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"

type Chat = {
  id: string
  title: string
}

export default function Sidebar() {
  const [chats, setChats] = useState<Chat[]>([])
  const [isOpen, setIsOpen] = useState(true)
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    const stored = localStorage.getItem("chat_list")
    if (stored) {
      setChats(JSON.parse(stored))
    }
  }, [])

  const handleNewChat = () => {
    const newId = Date.now().toString()
    router.push(`/chat/${newId}`)
  }

  const deleteChat = (id: string, e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    const updated = chats.filter((chat) => chat.id !== id)
    setChats(updated)
    localStorage.setItem("chat_list", JSON.stringify(updated))
    localStorage.removeItem(`chat_${id}`)
    if (pathname.includes(`/chat/${id}`)) {
      const newId = Date.now().toString()
      router.push(`/chat/${newId}`)
    }
  }

  const getCurrentChatId = () => {
    const match = pathname.match(/\/chat\/(.+)/)
    return match ? match[1] : null
  }

  return (
    <div
      className={`h-screen bg-black border-r border-gray-800 text-white transition-all duration-500 ease-in-out flex flex-col shadow-2xl shadow-cyan-500/10 relative ${
        isOpen ? "w-80" : "w-16"
      }`}
    >
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-950 via-black to-gray-950"></div>
      <div className="absolute top-0 right-0 w-1 h-full bg-gradient-to-b from-cyan-500 via-purple-500 to-pink-500 animate-pulse"></div>

      {/* Header */}
      <div className="relative flex items-center justify-between p-6 border-b border-gray-800/50">
        {isOpen && (
          <div className="flex items-center gap-3">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-lg blur-md opacity-50 group-hover:opacity-75 animate-pulse"></div>
              <div className="relative p-3 rounded-lg bg-gradient-to-r from-gray-900 to-black border border-gray-700">
                <Activity className="w-6 h-6 text-cyan-400 animate-pulse" />
              </div>
            </div>
            <div>
              <span className="font-bold text-xl bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                Neural Hub
              </span>
              <p className="text-xs text-gray-500">Quantum Interface</p>
            </div>
          </div>
        )}
        <Button
          variant="ghost"
          size="icon"
          className="relative group text-gray-400 hover:text-white hover:bg-gray-800/50 transition-all duration-300 hover:scale-110 active:scale-95"
          onClick={() => setIsOpen(!isOpen)}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          {isOpen ? (
            <X size={20} className="relative group-hover:animate-spin" />
          ) : (
            <Menu size={20} className="relative group-hover:animate-pulse" />
          )}
        </Button>
      </div>

      {/* New Chat Button */}
      <div className="relative p-6">
        <Button
          onClick={handleNewChat}
          className={`group relative w-full bg-gradient-to-r from-cyan-600 to-purple-700 hover:from-cyan-500 hover:to-purple-600 text-white border-0 shadow-lg hover:shadow-2xl hover:shadow-cyan-500/25 transition-all duration-300 hover:scale-105 active:scale-95 ${
            isOpen ? "justify-start h-12" : "justify-center px-0 h-12"
          }`}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-purple-500 rounded opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
          <Plus className="relative w-5 h-5 group-hover:animate-spin" />
          {isOpen && <span className="relative ml-3 font-semibold">Initialize New Session</span>}
        </Button>
      </div>

      {/* Chat List */}
      <div className="relative flex-1 overflow-hidden">
        {isOpen && (
          <div className="px-6 mb-4">
            <h2 className="text-sm font-bold text-gray-400 uppercase tracking-wider flex items-center gap-2">
              <Zap className="w-4 h-4 animate-pulse" />
              Active Sessions
            </h2>
          </div>
        )}

        <ScrollArea className="flex-1 px-3">
          <div className="space-y-3 pb-6">
            {chats.length === 0
              ? isOpen && (
                  <div className="px-6 py-12 text-center">
                    <div className="relative group mb-6">
                      <div className="absolute inset-0 bg-gradient-to-r from-gray-600 to-gray-800 rounded-full blur-xl opacity-30 group-hover:opacity-50 animate-pulse"></div>
                      <div className="relative p-6 rounded-full bg-gradient-to-r from-gray-900 to-black border border-gray-700">
                        <MessageCircle className="w-12 h-12 text-gray-600 animate-bounce" />
                      </div>
                    </div>
                    <p className="text-sm text-gray-400 font-medium">No active sessions</p>
                    <p className="text-xs text-gray-600 mt-2">Initialize neural interface above</p>
                  </div>
                )
              : chats.map((chat) => {
                  const isActive = getCurrentChatId() === chat.id
                  return (
                    <div
                      key={chat.id}
                      className={`group relative rounded-xl transition-all duration-300 hover:scale-[1.02] ${
                        isActive
                          ? "bg-gradient-to-r from-cyan-600/20 to-purple-600/20 border border-cyan-500/30 shadow-lg shadow-cyan-500/10"
                          : "hover:bg-gray-800/30 border border-transparent hover:border-gray-700/50"
                      }`}
                    >
                      <Link
                        href={`/chat/${chat.id}`}
                        className={`flex items-center gap-4 p-4 rounded-xl transition-all duration-300 ${
                          isOpen ? "" : "justify-center"
                        }`}
                      >
                        <div
                          className={`relative p-3 rounded-lg transition-all duration-300 ${
                            isActive
                              ? "bg-gradient-to-r from-cyan-600 to-purple-700 text-white shadow-lg shadow-cyan-500/25"
                              : "bg-gray-800 text-gray-400 group-hover:bg-gray-700 group-hover:text-gray-300"
                          }`}
                        >
                          {isActive && (
                            <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-lg opacity-20 animate-pulse"></div>
                          )}
                          <MessageCircle className="relative w-5 h-5" />
                        </div>
                        {isOpen && (
                          <div className="flex-1 min-w-0">
                            <p
                              className={`text-sm font-semibold truncate transition-colors duration-300 ${
                                isActive ? "text-white" : "text-gray-200 group-hover:text-white"
                              }`}
                            >
                              {chat.title}
                            </p>
                            <p className="text-xs text-gray-500 truncate">Neural session active</p>
                          </div>
                        )}
                      </Link>

                      {isOpen && (
                        <Button
                          variant="ghost"
                          size="icon"
                          className="absolute right-3 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 text-gray-500 hover:text-red-400 hover:bg-red-500/10 transition-all duration-300 h-8 w-8 hover:scale-110 active:scale-95"
                          onClick={(e) => deleteChat(chat.id, e)}
                          title="Terminate session"
                        >
                          <Trash2 className="w-4 h-4 hover:animate-bounce" />
                        </Button>
                      )}
                    </div>
                  )
                })}
          </div>
        </ScrollArea>
      </div>

      {/* Footer */}
      {isOpen && (
        <div className="relative p-6 border-t border-gray-800/50">
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-ping"></div>
              <p className="text-xs text-gray-400 font-medium">System Online</p>
            </div>
            <p className="text-xs text-gray-600">Powered by Quantum AI</p>
          </div>
        </div>
      )}
    </div>
  )
}
