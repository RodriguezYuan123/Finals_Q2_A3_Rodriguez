import { useState } from 'react';
import { useTodos } from '../hooks/useTodos';
import type { Todo } from '../types';

interface EditProps {
  todo: Todo;
  onClose: () => void;
}

const EditTodoModal = ({ todo, onClose }: EditProps) => {
  const { updateTodo } = useTodos();
  const [title, setTitle] = useState(todo.title);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim().length < 3) {
      setError('Title must be at least 3 characters');
      return;
    }

    await updateTodo(todo.id, { title });
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="glass modal-content">
        <h3 className="modal-header">Edit Objective</h3>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <input 
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                setError('');
              }}
              autoFocus
            />
            {error && <span className="error-text">{error}</span>}
          </div>
          
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '1rem' }}>
            <button 
              type="button" 
              className="btn-icon" 
              onClick={onClose}
              style={{ width: '100px' }}
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="btn-primary"
              style={{ width: '100px' }}
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditTodoModal;
