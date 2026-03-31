import { useTodos } from '../hooks/useTodos';
import TodoItem from './TodoItem';

const TodoList = () => {
  const { todos } = useTodos();

  if (todos.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-secondary)' }}>
        No objectives currently. Add one above!
      </div>
    );
  }

  return (
    <ul className="todo-list">
      {/* DEBT FIX 3: Replaced map argument index with object id for React keys to ensure performant reconciliation */}
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </ul>
  );
};

export default TodoList;
