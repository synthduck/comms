import { useState } from 'react';
import axios from 'axios';

type Role = 'user' | 'bot';

interface ChatMessage {
  role: Role;
  content: string;
}

interface ChatResponse {
  reply: string;
}

export default function ChatBox() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async (content: string) => {
    const userMessage: ChatMessage = { role: 'user', content };
    setMessages((prev) => [...prev, userMessage]);
    setLoading(true);

    try {
      const res = await axios.post<ChatResponse>('/api/chat', { query: content });

      const botMessage: ChatMessage = { role: 'bot', content: res.data.reply };
      setMessages((prev) => [...prev, botMessage]);
    } catch (err) {
      const errorMessage: ChatMessage = { role: 'bot', content: 'Error retrieving response.' };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      sendMessage(input);
      setInput('');
    }
  };

  return (
    <div style={{ maxWidth: 600, margin: '2rem auto' }}>
      <div style={{ border: '1px solid #ccc', padding: '1rem', height: '300px', overflowY: 'auto' }}>
        {messages.map((msg, i) => (
          <div key={i} style={{ textAlign: msg.role === 'user' ? 'right' : 'left' }}>
            <p><strong>{msg.role}:</strong> {msg.content}</p>
          </div>
        ))}
        {loading && <p><em>Bot is typing...</em></p>}
      </div>

      <form onSubmit={handleSubmit} style={{ marginTop: '1rem' }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
          style={{ width: '80%' }}
        />
        <button type="submit" disabled={loading}>Send</button>
      </form>
    </div>
  );
}
