'use client';

import { useEffect, useState } from 'react';
import { socket } from '../../lib/socket';

export default function Chat() {
    const [message, setMessage] = useState('');
    const [sentMessages, setSentMessages] = useState<string[]>([]);

    useEffect(() => {
        socket.on('connect', () => {
            console.log('Connected to socket server');
        });

        return () => {
            socket.off('connect');
        };
    }, []);

    const handleSend = () => {
        if (message.trim()) {
            socket.emit('chat message', message);
            setMessage('');
            setSentMessages(messages => [...messages, message]);
        }
    };

    return (
        <div>
            <input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type a message..."
            />
            <button onClick={handleSend}>Send</button>
            {sentMessages.length > 0 && sentMessages.map((msg, index) => (
                <div key={index}>{msg}</div>
            ))}
        </div>
    );
}
