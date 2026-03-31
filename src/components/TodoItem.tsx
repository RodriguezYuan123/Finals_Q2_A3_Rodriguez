import { useState } from 'react';
import type { Todo } from '../types';
import { useTodos } from '../hooks/useTodos';
import { Pencil, Trash2, CheckCircle, Circle } from 'lucide-react';
import EditTodoModal from './EditTodoModal';

interface Props {
  todo: Todo;
}

const TodoItem = ({ todo }: Props) => {
  const { updateTodo, deleteTodo } = useTodos();
  const [isEditing, setIsEditing] = useState(false);

  const toggleCompleted = () => {
    updateTodo(todo.id, { completed: !todo.completed });
  };

  const removeTodo = () => {
    if (confirm('Are you sure you want to delete this task?')) {
      // DEBT FIX 1: Passes ID to delete action
      deleteTodo(todo.id);
    }
  };

  return (
    <>
      <li className={`glass-panel todo-item ${todo.completed ? 'completed' : ''}`}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flex: 1 }}>
          <button 
            onClick={toggleCompleted} 
            className="btn-icon" 
            style={{ padding: 0, border: 'none', background: 'transparent' }}
          >
            {todo.completed ? <CheckCircle color="var(--success-color)" /> : <Circle />}
          </button>
          <span className="todo-title" style={{ flex: 1, fontSize: '1.1rem' }}>
            {todo.title}
          </span>
          {/* Bonus A / B metadata could optionally be shown here, but let's keep it clean */}
        </div>

        <div className="todo-actions">
           {!todo.completed && (
              <button 
                className="btn-icon" 
                onClick={() => setIsEditing(true)}
                title="Edit task"
              >
                <Pencil size={18} />
              </button>
           )}
          <button 
            className="btn-icon" 
            style={{ color: 'var(--danger-color)' }}
            onClick={removeTodo}
            title="Delete task"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </li>

      {isEditing && (
        <EditTodoModal 
          todo={todo} 
          onClose={() => setIsEditing(false)} 
        />
      )}
    </>
  );
};

export default TodoItem;
