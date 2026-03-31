import { useForm } from 'react-hook-form';
import { useTodos } from '../hooks/useTodos';
import { Plus } from 'lucide-react';

interface FormValues {
  title: string;
}

const AddTodoForm = () => {
  const { addTodo, todos } = useTodos();
  
  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormValues>();

  const onSubmit = async (data: FormValues) => {
    // Challenge A logic constraint - Max 5 tasks
    if (todos.length >= 5) return;
    
    await addTodo(data.title);
    reset();
  };

  // Bonus Challenge A limit
  const isFull = todos.length >= 5;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="add-form" style={{ flexDirection: 'column', gap: '0.25rem' }}>
      <div style={{ display: 'flex', gap: '1rem', width: '100%' }}>
        <div style={{ flex: 1, position: 'relative' }}>
          <input
            {...register('title', { required: 'Task title is required', minLength: { value: 3, message: 'Too short!' } })}
            placeholder={isFull ? 'Capacity reached (Max 5)' : 'What needs to be done?'}
            disabled={isFull}
            autoComplete="off"
            style={{ 
              borderColor: errors.title ? 'var(--danger-color)' : 'var(--glass-border)'
            }}
          />
        </div>
        <button 
          type="submit" 
          className="btn-primary" 
          disabled={isFull}
          style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Plus size={18} /> Add
        </button>
      </div>
      {errors.title && <span className="error-text" style={{ color: 'var(--danger-color)', fontSize: '0.85rem' }}>{errors.title.message}</span>}
      {isFull && <span className="error-text" style={{ color: 'var(--accent-color)', fontSize: '0.85rem' }}>Focus on existing tasks first.</span>}
    </form>
  );
};

export default AddTodoForm;
