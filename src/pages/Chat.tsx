import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Key, AlertCircle, CheckCircle, Settings } from 'lucide-react';
import { GeminiAPI, APIKeyManager } from '../utils/geminiApi';
import { ChatMessage } from '../types';

const Chat: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      content: "Hello! I can help explore general farming questions. AI responses can be inaccurate, so check important crop, pesticide, and safety decisions with a trusted local agricultural adviser.",
      sender: 'ai',
      timestamp: new Date()
    }
  ]);
  
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [apiKey, setApiKey] = useState(APIKeyManager.getAPIKey() || '');
  const [showAPISetup, setShowAPISetup] = useState(!APIKeyManager.hasValidAPIKey());
  const apiKeyStatus: 'none' | 'valid' | 'invalid' = !apiKey
    ? 'none'
    : GeminiAPI.isValidAPIKey(apiKey) ? 'valid' : 'invalid';
  const [apiKeyFeedback, setApiKeyFeedback] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSaveAPIKey = () => {
    if (GeminiAPI.isValidAPIKey(apiKey)) {
      try {
        APIKeyManager.saveAPIKey(apiKey);
        setShowAPISetup(false);
        setApiKeyFeedback('');
      } catch (error) {
        setApiKeyFeedback(error instanceof Error ? error.message : 'The API key could not be saved.');
      }
    } else {
      setApiKeyFeedback('Enter a Gemini API key that starts with "AIzaSy".');
    }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const savedApiKey = APIKeyManager.getAPIKey();
    if (!savedApiKey || !GeminiAPI.isValidAPIKey(savedApiKey)) {
      setApiKeyFeedback('Add a valid Gemini API key before starting a chat.');
      setShowAPISetup(true);
      return;
    }

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      content: inputMessage,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);
    setApiKeyFeedback('');

    try {
      const geminiAPI = new GeminiAPI(savedApiKey);
      const response = await geminiAPI.generateContent(userMessage.content);

      const aiMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        content: response,
        sender: 'ai',
        timestamp: new Date()
      };

      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      const errorMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        content: error instanceof Error
          ? `I couldn't get a response: ${error.message}`
          : 'I could not get a response because an unexpected error occurred.',
        sender: 'ai',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickQuestion = (question: string) => {
    setInputMessage(question);
  };

  const sampleQuestions = [
    "What crops should I plant this season on my 10-hectare farm?",
    "How do I prepare my soil for planting tomatoes?",
    "What's the best natural pest control for my vegetable garden?",
    "When should I harvest my wheat crop?",
    "How can I increase my corn yield this year?",
    "What fertilizer should I use for better potato growth?"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-forest-50 to-earth-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-forest-900 mb-4">AI Farming Assistant</h1>
          <p className="text-earth-600 max-w-2xl mx-auto text-lg leading-relaxed">
            Ask general farming questions and review AI-generated suggestions. Verify advice against local conditions and trusted agricultural guidance.
          </p>
        </div>

        {/* API Key Setup */}
        {showAPISetup && (
          <div className="bg-white border border-orange-200 rounded-2xl p-6 mb-6 shadow-lg">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Key className="h-6 w-6 text-orange-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-forest-900 mb-2">Set Up Your AI Assistant</h3>
                <p className="text-earth-600 mb-4">
                  To use Gemini chat, provide your own Google Gemini API key. Google controls availability, terms, and any usage charges.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex-1">
                    <input
                      type="password"
                      aria-label="Gemini API key"
                      placeholder="Enter your Gemini API key (starts with AIzaSy...)"
                      value={apiKey}
                      onChange={(e) => setApiKey(e.target.value)}
                      className="w-full px-4 py-3 border border-earth-300 rounded-xl focus:ring-2 focus:ring-forest-500 focus:border-forest-500 transition-colors"
                    />
                    {apiKeyStatus === 'invalid' && (
                      <p className="text-red-600 text-sm mt-1 flex items-center">
                        <AlertCircle className="h-4 w-4 mr-1" />
                        Invalid API key format
                      </p>
                    )}
                    {apiKeyStatus === 'valid' && (
                      <p className="text-green-600 text-sm mt-1 flex items-center">
                        <CheckCircle className="h-4 w-4 mr-1" />
                        Valid API key format
                      </p>
                    )}
                    {apiKeyFeedback && (
                      <p role="alert" className="text-red-600 text-sm mt-1">{apiKeyFeedback}</p>
                    )}
                  </div>
                  <button
                    onClick={handleSaveAPIKey}
                    disabled={!GeminiAPI.isValidAPIKey(apiKey)}
                    className="px-6 py-3 bg-forest-600 text-white rounded-xl font-semibold hover:bg-forest-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    Save & Continue
                  </button>
                </div>
                <div className="mt-3 text-sm text-earth-600">
                  <a 
                    href="https://ai.google.dev/gemini-api/docs/api-key" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-forest-600 hover:text-forest-700 underline font-medium"
                  >
                    Get a Gemini API key here →
                  </a>
                </div>
                <p className="mt-3 text-sm text-earth-600">
                  Your key is kept in this browser tab's session storage. This demo calls Google directly;
                  use a server-side proxy before deploying a public app.
                </p>
                {APIKeyManager.hasValidAPIKey() && (
                  <button
                    type="button"
                    onClick={() => {
                      APIKeyManager.clearAPIKey();
                      setApiKey('');
                      setApiKeyFeedback('The saved key was removed from this browser session.');
                    }}
                    className="mt-3 text-sm font-medium text-red-700 underline"
                  >
                    Forget saved key
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Chat Interface */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-earth-200">
          {/* Header */}
          <div className="bg-gradient-to-r from-forest-600 to-earth-600 text-white p-6 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white bg-opacity-20 rounded-xl flex items-center justify-center">
                <Bot className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-semibold">AgriSmart AI Assistant</h3>
                <p className="text-sm opacity-90">Ready to help with your farming questions</p>
              </div>
            </div>
            <button
              onClick={() => setShowAPISetup(!showAPISetup)}
              aria-label="Gemini API key settings"
              aria-expanded={showAPISetup}
              className="p-2 rounded-lg hover:bg-white hover:bg-opacity-20 transition-colors"
            >
              <Settings className="h-5 w-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="h-96 overflow-y-auto p-6 space-y-6 bg-gradient-to-b from-gray-50 to-white">
            {messages.map((message) => (
              <div key={message.id} className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`flex items-start space-x-3 max-w-xs lg:max-w-md ${message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    message.sender === 'user' 
                      ? 'bg-gradient-to-br from-forest-500 to-forest-600 text-white' 
                      : 'bg-gradient-to-br from-sky-500 to-sky-600 text-white'
                  }`}>
                    {message.sender === 'user' ? (
                      <User className="h-5 w-5" />
                    ) : (
                      <Bot className="h-5 w-5" />
                    )}
                  </div>
                  <div className={`px-4 py-3 rounded-2xl max-w-sm ${
                    message.sender === 'user' 
                      ? 'bg-gradient-to-r from-forest-500 to-forest-600 text-white' 
                      : 'bg-white border border-earth-200 text-earth-900 shadow-sm'
                  }`}>
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
                    <p className={`text-xs mt-2 ${
                      message.sender === 'user' ? 'text-forest-200' : 'text-earth-500'
                    }`}>
                      {message.timestamp.toLocaleTimeString()}
                    </p>
                  </div>
                </div>
              </div>
            ))}
            
            {isLoading && (
              <div className="flex justify-start">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500 to-sky-600 flex items-center justify-center text-white">
                    <Bot className="h-5 w-5" />
                  </div>
                  <div className="bg-white border border-earth-200 px-4 py-3 rounded-2xl shadow-sm">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-earth-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-earth-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                      <div className="w-2 h-2 bg-earth-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Questions */}
          <div className="border-t bg-earth-50 p-4">
            <p className="text-sm font-medium text-earth-700 mb-3">Try asking about:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {sampleQuestions.slice(0, 4).map((question, index) => (
                <button
                  key={index}
                  onClick={() => handleQuickQuestion(question)}
                  className="text-xs bg-white border border-earth-200 rounded-xl px-3 py-2 hover:bg-forest-50 hover:border-forest-300 transition-colors text-left"
                >
                  {question}
                </button>
              ))}
            </div>
          </div>

          {/* Input */}
          <form onSubmit={handleSendMessage} className="border-t p-4 bg-white">
            <div className="flex space-x-4">
              <input
                type="text"
                aria-label="Ask a farming question"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Ask me anything about farming..."
                className="flex-1 px-4 py-3 border border-earth-300 rounded-xl focus:ring-2 focus:ring-forest-500 focus:border-forest-500 transition-colors"
                disabled={isLoading || !APIKeyManager.hasValidAPIKey()}
              />
              <button
                type="submit"
                disabled={isLoading || !inputMessage.trim() || !APIKeyManager.hasValidAPIKey()}
                className="bg-gradient-to-r from-forest-600 to-forest-700 text-white px-6 py-3 rounded-xl hover:from-forest-700 hover:to-forest-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-semibold"
              >
                <Send className="h-5 w-5" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Chat;