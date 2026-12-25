// src/components/Chat/ChatBox.js
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Smile, Paperclip, XCircle, MessageSquare } from 'lucide-react';
import EmojiPicker from 'emoji-picker-react';
import socketService from '../../services/socket';
import { messagesAPI, resolveAssetUrl } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import Loader from '../Common/Loader';
import toast from 'react-hot-toast';
import { format } from 'date-fns';

const ChatBox = ({ teamId }) => {
  const { user } = useAuth();
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const messagesEndRef = useRef(null);

  const currentUserId = user?.id || user?._id;

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (!teamId || !user) return;

    const fetchMessages = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await messagesAPI.getMessages(teamId, { limit: 50 });
        setMessages(response.data);
      } catch (err) {
        console.error('Failed to fetch messages:', err);
        setError('Failed to load messages. Please try again.');
        toast.error('Failed to load chat messages.');
      } finally {
        setLoading(false);
      }
    };

    fetchMessages();
    socketService.joinTeam(teamId);

    const handleNewMessage = (message) => {
      setMessages((prevMessages) => [...prevMessages, message]);
    };

    socketService.onNewMessage(handleNewMessage);

    return () => {
      socketService.leaveTeam(teamId);
      // Only remove this chat's listener so global notification listeners stay intact!
      socketService.offNewMessage(handleNewMessage);
    };
  }, [teamId, user]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !user) return;

    socketService.sendMessage(teamId, {
      content: newMessage.trim(),
      senderId: currentUserId,
      type: 'text',
    });
    setNewMessage('');
    setShowEmojiPicker(false);
  };

  const onEmojiClick = (emojiObject) => {
    setNewMessage((prevMsg) => prevMsg + emojiObject.emoji);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[320px] bg-slate-950/60 rounded-2xl border border-white/5">
        <Loader size={32} color="text-primary" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-[260px] bg-slate-950/60 rounded-2xl border border-white/5 text-red-400">
        <p>{error}</p>
        <button onClick={() => window.location.reload()} className="text-primary mt-2 hover:underline">
          Reload Chat
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-[520px] bg-slate-950/60 rounded-2xl shadow-inner border border-white/10 overflow-hidden">
      {/* Messages Display Area */}
      <div className="flex-grow overflow-y-auto p-5 space-y-4 custom-scrollbar">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-slate-500 gap-2">
            <MessageSquare className="h-10 w-10 opacity-40" />
            <p className="text-sm">No messages yet. Break the ice with your squad!</p>
          </div>
        ) : (
          messages.map((msg) => {
            const isSelf = msg.sender?._id === currentUserId;
            const avatar =
              resolveAssetUrl(isSelf ? user.profile?.avatar : msg.sender?.profile?.avatar) ||
              `https://ui-avatars.com/api/?name=${encodeURIComponent(msg.sender?.username || 'U')}&background=6366f1&color=fff`;

            return (
              <motion.div
                key={msg._id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className={`flex items-end gap-2.5 ${isSelf ? 'justify-end' : 'justify-start'}`}
              >
                {!isSelf && (
                  <img
                    src={avatar}
                    alt={msg.sender?.username}
                    className="w-8 h-8 rounded-full object-cover flex-shrink-0 border border-white/10 bg-slate-800"
                  />
                )}
                <div
                  className={`flex flex-col px-4 py-2.5 rounded-2xl max-w-[75%] ${
                    isSelf
                      ? 'bg-gradient-to-r from-primary to-indigo-500 text-white rounded-br-sm shadow-glow-primary/20'
                      : 'bg-slate-800/80 border border-white/5 text-lighttext rounded-bl-sm'
                  }`}
                >
                  {!isSelf && (
                    <span className="text-xs font-semibold mb-1 text-secondary">
                      {msg.sender?.profile?.firstName || msg.sender?.username}
                    </span>
                  )}
                  <p className="text-sm leading-relaxed break-words">{msg.content}</p>
                  <span className={`text-[10px] mt-1 ${isSelf ? 'text-indigo-100/75 text-right' : 'text-slate-400'}`}>
                    {format(new Date(msg.createdAt), 'h:mm a')}
                  </span>
                </div>
                {isSelf && (
                  <img
                    src={avatar}
                    alt={user.username}
                    className="w-8 h-8 rounded-full object-cover flex-shrink-0 border border-primary/40 bg-slate-800"
                  />
                )}
              </motion.div>
            );
          })
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Emoji Picker */}
      <AnimatePresence>
        {showEmojiPicker && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="w-full border-t border-white/10"
          >
            <EmojiPicker onEmojiClick={onEmojiClick} theme="dark" width="100%" height={280} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Message Input Area */}
      <form onSubmit={handleSendMessage} className="p-3.5 bg-slate-900/80 border-t border-white/10 flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => setShowEmojiPicker(!showEmojiPicker)}
          className="p-2 text-slate-400 hover:text-primary transition-colors rounded-lg hover:bg-white/5"
          title="Pick an emoji"
        >
          {showEmojiPicker ? <XCircle className="h-5 w-5" /> : <Smile className="h-5 w-5" />}
        </button>
        <button
          type="button"
          className="p-2 text-slate-600 cursor-not-allowed rounded-lg"
          title="Attachments coming soon"
          disabled
        >
          <Paperclip className="h-5 w-5" />
        </button>
        <input
          type="text"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          placeholder="Type your message..."
          className="flex-grow bg-white/5 border border-white/10 rounded-xl text-white text-sm placeholder-slate-500 px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all"
        />
        <button
          type="submit"
          className="p-2.5 bg-gradient-to-r from-primary to-secondary rounded-xl text-white hover:shadow-glow-primary transition-all disabled:opacity-40 disabled:cursor-not-allowed"
          disabled={!newMessage.trim()}
          title="Send message"
        >
          <Send className="h-5 w-5" />
        </button>
      </form>
    </div>
  );
};

export default ChatBox;
