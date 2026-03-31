import AddTodoForm from '../components/AddTodoForm';
import TodoList from '../components/TodoList';

const TodoPage = () => {
  return (
    <div>
      <div className="glass-panel" style={{ padding: '2rem', marginBottom: '2rem' }}>
        <h2>Add Objective</h2>
        <div style={{ marginTop: '1rem' }}>
          <AddTodoForm />
        </div>
      </div>

      <div className="glass-panel" style={{ padding: '2rem' }}>
        <h2>Your Tasks</h2>
        <div style={{ marginTop: '1rem' }}>
          <TodoList />
        </div>
      </div>
    </div>
  );
};

export default TodoPage;
