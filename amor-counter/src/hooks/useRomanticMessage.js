import { useState, useEffect } from 'react';
import { romanticMessages } from '../data/messages';

const STORAGE_KEY = 'usedMessages';

export const useRomanticMessage = () => {
  const [message, setMessage] = useState('');

  useEffect(() => {
    const getUnusedMessage = () => {
      // Recupera mensagens já usadas do localStorage
      const usedMessagesJson = localStorage.getItem(STORAGE_KEY);
      let usedMessages = usedMessagesJson ? JSON.parse(usedMessagesJson) : [];

      // Se todas as mensagens já foram usadas, reseta a lista
      if (usedMessages.length >= romanticMessages.length) {
        usedMessages = [];
        localStorage.setItem(STORAGE_KEY, JSON.stringify([]));
      }

      // Filtra mensagens não usadas
      const availableMessages = romanticMessages.filter(
        (msg) => !usedMessages.includes(msg)
      );

      // Seleciona uma mensagem aleatória das disponíveis
      const randomIndex = Math.floor(Math.random() * availableMessages.length);
      const selectedMessage = availableMessages[randomIndex];

      // Adiciona a mensagem selecionada à lista de usadas
      usedMessages.push(selectedMessage);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(usedMessages));

      return selectedMessage;
    };

    setMessage(getUnusedMessage());
  }, []);

  return message;
};
