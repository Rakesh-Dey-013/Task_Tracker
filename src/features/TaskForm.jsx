import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTask } from './tasksSlice';
import { toast } from 'react-toastify';

const TaskForm = ({ onClose }) => {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('High');
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      toast.error('Please enter a task title');
      return;
    }
    dispatch(addTask({ title, priority }));
    toast.success('Task added successfully');
    setTitle('');
    setPriority('High');
    onClose();
  };

  return (
   <div className="fixed inset-0 backdrop-blur-[1px] flex items-center justify-center z-50 m-3">

      <div className="bg-zinc-900/90 p-6 rounded-lg w-full max-w-md border border-gray-600">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-semibold text-white">Create Task</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            ✕
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-gray-300 mb-2" htmlFor="title">
              Title
            </label>
            <input
              id="title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3 py-2 bg-zinc-800 text-white rounded focus:outline-none focus:ring-2 focus:ring-blue-700"
              placeholder="Enter task title"
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-300 mb-2" htmlFor="priority">
              Set Priority
            </label>
            <select
              id="priority"
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className="w-full px-3 py-2 bg-zinc-800 text-white rounded focus:outline-none focus:ring-2 focus:ring-blue-700"
            >
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded transition duration-200 mt-2"
          >
            Add Task
          </button>
        </form>
      </div>
    </div>
  );
};

export default TaskForm;