import { createContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import axios from 'axios';
import type { Todo, ChainStatus } from '../types';

interface TodoContextType {
  todos: Todo[];
  chainStatus: ChainStatus;
  fetchTodos: () => Promise<void>;
  addTodo: (title: string) => Promise<void>;
  updateTodo: (id: string, updates: Partial<Todo>) => Promise<void>;
  deleteTodo: (id: string) => Promise<void>;
  verifyChain: () => Promise<void>;
}

export const TodoContext = createContext<TodoContextType | undefined>(undefined);

const API_URL = 'http://localhost:5000/api/todos';

export const TodoProvider = ({ children }: { children: ReactNode }) => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [chainStatus, setChainStatus] = useState<ChainStatus>('Validating');

  const verifyChain = async () => {
    try {
      if (todos.length === 0) {
        setChainStatus('Chain Valid');
        return;
      }
      setChainStatus('Validating');
      const res = await axios.get(`${API_URL}/verify`);
      if (res.status === 200) {
        setChainStatus('Chain Valid');
      }
    } catch (error) {
       // Backend returns 409 Conflict if tampered
       setChainStatus('Chain Tampered');
    }
  };

  const fetchTodos = async () => {
    try {
      const res = await axios.get(API_URL);
      setTodos(res.data);
    } catch (error) {
      console.error('Failed to fetch todos:', error);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  // Whenever todos change, inherently verify the chain (Bonus Challenge B)
  useEffect(() => {
    verifyChain();
  }, [todos]);

  const addTodo = async (title: string) => {
    try {
      const res = await axios.post(API_URL, { title, completed: false });
      if (res.status === 201) {
        // Enforce immutability
        setTodos(prev => [...prev, res.data]);
      }
    } catch (error) {
      console.error('Failed to add todo:', error);
    }
  };

  const updateTodo = async (id: string, updates: Partial<Todo>) => {
    try {
      // Opt for optimistic or wait for backend. Requirement: "Only update after successful 2xx response"
      const current = todos.find(t => t.id === id);
      if (!current) return;
      
      const payload = { ...current, ...updates };
      const reqPayload = { title: payload.title, completed: payload.completed };
      
      const res = await axios.put(`${API_URL}/${id}`, reqPayload);
      if (res.status === 200) {
        // Technically wait to refetch since update alters subsequent hashes
        await fetchTodos();
        
        // DEBT FIX #2: Use map instead of filter for local update if we didn't re-fetch
        /*
        setTodos(prev => prev.map(t => 
           t.id === id ? { ...t, ...res.data } : t
        ));
        */
      }
    } catch (error) {
      console.error('Failed to update todo:', error);
    }
  };

  const deleteTodo = async (id: string) => {
    try {
      const res = await axios.delete(`${API_URL}/${id}`);
      if (res.status === 204) {
        // Technically wait to refetch since delete alters subsequent hashes
        await fetchTodos();

        // DEBT FIX #1: Ensure target is `id` instead of `title`
        /* setTodos(prev => prev.filter(t => t.id !== id)); */
      }
    } catch (error) {
      console.error('Failed to delete todo:', error);
    }
  };

  return (
    <TodoContext.Provider value={{
      todos,
      chainStatus,
      fetchTodos,
      addTodo,
      updateTodo,
      deleteTodo,
      verifyChain
    }}>
      {children}
    </TodoContext.Provider>
  );
};
