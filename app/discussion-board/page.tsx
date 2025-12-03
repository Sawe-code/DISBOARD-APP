// app/discussion-board/page.tsx
'use client'

import { useState, useRef, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'

interface Message {
  id: string
  user: string
  username: string
  text: string
  timestamp: Date
  isAI?: boolean
  userAvatar?: string
}

interface User {
  id: string
  name: string
  username: string
  isOnline: boolean
}

export default function DiscussionBoard() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const space = searchParams.get('space')
  
  const [messages, setMessages] = useState<Message[]>([])
  const [newMessage, setNewMessage] = useState('')
  const [isRecording, setIsRecording] = useState(false)
  const [isInMeeting, setIsInMeeting] = useState(false)
  const [currentUser, setCurrentUser] = useState<any>(null)
  const [activeUsers, setActiveUsers] = useState<User[]>([])
  
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Get current user from localStorage
    const userData = localStorage.getItem('user')
    if (userData) {
      const user = JSON.parse(userData)
      setCurrentUser(user)
      
      // Set active users (simulated)
      setActiveUsers([
        { id: '1', name: user.name, username: user.username, isOnline: true },
        { id: '2', name: 'Bonface', username: 'Bonii', isOnline: true },
        { id: '3', name: 'Frankline', username: 'Frank', isOnline: false },
        { id: '4', name: 'Mercy', username: 'Mercy_sawe', isOnline: true }
      ])
    } else {
      // Redirect to login if no user found
      router.push('/')
    }
  }, [router])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  // AI Response Simulation
  const generateAIResponse = async (userMessage: string) => {
    try {
      const response = await fetch('/api/ai-chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          message: userMessage,
          space: space || 'general'
        }),
      })
      
      const data = await response.json()
      return data.response
    } catch (error) {
      console.error('Error getting AI response:', error)
      return "I'm here to help with collaboration! Feel free to ask questions or share ideas."
    }
  }

  const handleSendMessage = async () => {
    if (!newMessage.trim() || !currentUser) return

    const userMessage: Message = {
      id: Date.now().toString(),
      user: currentUser.name,
      username: currentUser.username,
      text: newMessage,
      timestamp: new Date(),
      userAvatar: currentUser.username.substring(0, 2).toUpperCase()
    }

    setMessages(prev => [...prev, userMessage])
    setNewMessage('')

    // Generate AI response for certain triggers
    if (newMessage.toLowerCase().includes('?') || 
        newMessage.toLowerCase().includes('help') ||
        Math.random() > 0.7) { // 30% chance for AI response
      try {
        const aiResponse = await generateAIResponse(newMessage)
        const aiMessage: Message = {
          id: (Date.now() + 1).toString(),
          user: 'EduBoard AI',
          username: 'eduboard_ai',
          text: aiResponse,
          timestamp: new Date(),
          isAI: true
        }
        setMessages(prev => [...prev, aiMessage])
      } catch (error) {
        console.error('Error getting AI response:', error)
      }
    }
  }

  const startMeeting = () => {
    setIsInMeeting(true)
    // Add meeting started message
    const meetingMessage: Message = {
      id: Date.now().toString(),
      user: 'System',
      username: 'system',
      text: `${currentUser?.name} started a video meeting. Click to join.`,
      timestamp: new Date()
    }
    setMessages(prev => [...prev, meetingMessage])
  }

  const shareScreen = async () => {
    try {
      const stream = await navigator.mediaDevices.getDisplayMedia({
        video: true,
        audio: true
      })
      // Handle screen sharing stream
      console.log('Screen sharing started', stream)
      
      const shareMessage: Message = {
        id: Date.now().toString(),
        user: 'System',
        username: 'system',
        text: `${currentUser?.name} started screen sharing.`,
        timestamp: new Date()
      }
      setMessages(prev => [...prev, shareMessage])
    } catch (error) {
      console.error('Error sharing screen:', error)
    }
  }

  const getSpaceTitle = () => {
    const spaces: { [key: string]: string } = {
      'web-dev': 'Web Development',
      'data-science': 'Data Science',
      'ui-ux': 'UI/UX Design',
      'ml': 'Machine Learning'
    }
    return spaces[space || ''] || 'General Discussion'
  }

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-white">Loading...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <header className="bg-gray-800 border-b border-gray-700 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => router.push('/dashboard')}
              className="text-gray-400 hover:text-white flex items-center gap-2"
            >
              ← Back to Dashboard
            </button>
            <div>
              <h1 className="text-xl font-bold">{getSpaceTitle()} Space</h1>
              <p className="text-gray-400 text-sm">Collaborate with your team in real-time</p>
            </div>
          </div>
          <div className="flex gap-3">
            <button
              onClick={startMeeting}
              className={`px-4 py-2 rounded-lg font-medium ${
                isInMeeting 
                  ? 'bg-red-600 hover:bg-red-700' 
                  : 'bg-green-600 hover:bg-green-700'
              }`}
            >
              {isInMeeting ? 'Leave Meeting' : 'Start Meeting'}
            </button>
            <button
              onClick={shareScreen}
              className="bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-700 font-medium"
            >
              Share Screen
            </button>
          </div>
        </div>
      </header>

      <div className="flex h-[calc(100vh-80px)]">
        {/* Sidebar - Active Users */}
        <div className="w-80 bg-gray-800 border-r border-gray-700 p-4 flex flex-col">
          <h2 className="font-semibold mb-4 text-lg">Team Members</h2>
          <div className="space-y-2 flex-1">
            {activeUsers.map(user => (
              <div key={user.id} className="flex items-center gap-3 p-3 rounded hover:bg-gray-700">
                <div className="relative">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-sm">
                      {user.username.substring(0, 2).toUpperCase()}
                    </span>
                  </div>
                  <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-gray-800 ${
                    user.isOnline ? 'bg-green-500' : 'bg-gray-500'
                  }`}></div>
                </div>
                <div className="flex-1">
                  <p className="font-medium">{user.name}</p>
                  <p className="text-gray-400 text-sm">@{user.username}</p>
                </div>
                {user.isOnline && (
                  <span className="text-xs text-green-400 bg-green-900 px-2 py-1 rounded">Online</span>
                )}
              </div>
            ))}
          </div>

          {/* AI Tools Section */}
          <div className="mt-6 p-4 bg-gray-750 rounded-lg">
            <h3 className="font-semibold mb-3">AI Collaboration Tools</h3>
            <button
              onClick={() => setIsRecording(!isRecording)}
              className={`w-full py-2 px-4 rounded-lg font-medium ${
                isRecording ? 'bg-red-600' : 'bg-gray-600'
              } hover:opacity-90 mb-2`}
            >
              {isRecording ? '⏹️ Stop Recording' : '⏺️ Record Meeting'}
            </button>
            <button 
              onClick={() => generateAIResponse('Can you summarize our discussion so far?')}
              className="w-full py-2 px-4 bg-purple-600 rounded-lg font-medium hover:bg-purple-700"
            >
              📝 Meeting Summary
            </button>
          </div>
        </div>

        {/* Main Content - Chat Area */}
        <div className="flex-1 flex flex-col">
          {/* Messages */}
          <div className="flex-1 p-6 overflow-y-auto">
            <div className="max-w-4xl mx-auto space-y-4">
              {messages.length === 0 ? (
                <div className="text-center text-gray-400 py-12">
                  <div className="text-6xl mb-4">💬</div>
                  <h3 className="text-xl font-semibold mb-2">No messages yet</h3>
                  <p>Start the conversation by sending a message!</p>
                </div>
              ) : (
                messages.map(message => (
                  <div
                    key={message.id}
                    className={`flex ${message.username === currentUser.username ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl ${
                        message.username === currentUser.username
                          ? 'bg-blue-600 text-white'
                          : message.isAI
                          ? 'bg-purple-600 text-white'
                          : message.user === 'System'
                          ? 'bg-yellow-600 text-white'
                          : 'bg-gray-700 text-white'
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-1">
                        {!message.isAI && message.user !== 'System' && (
                          <div className="w-6 h-6 bg-gradient-to-br from-green-500 to-blue-600 rounded-full flex items-center justify-center text-xs font-bold">
                            {message.userAvatar}
                          </div>
                        )}
                        <div className="font-medium text-sm">
                          {message.isAI ? '🤖 ' : ''}{message.user}
                          {message.user !== 'System' && <span className="opacity-70"> @{message.username}</span>}
                        </div>
                      </div>
                      <div className="text-sm">{message.text}</div>
                      <div className="text-xs opacity-70 mt-1">
                        {message.timestamp.toLocaleTimeString()}
                      </div>
                    </div>
                  </div>
                ))
              )}
              <div ref={messagesEndRef} />
            </div>
          </div>

          {/* Message Input */}
          <div className="border-t border-gray-700 p-4 bg-gray-800">
            <div className="max-w-4xl mx-auto flex gap-3">
              <input
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder={`Ask a question here... (Press Enter to send)`}
                className="flex-1 bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500"
              />
              <button
                onClick={handleSendMessage}
                className="bg-blue-600 px-6 py-3 rounded-lg hover:bg-blue-700 font-medium flex items-center gap-2"
              >
                <span>Send</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}