import { useDispatch } from 'react-redux';
import { toggleTask, deleteTask, editTask } from './tasksSlice';
import { toast } from 'react-toastify';
import { useState } from 'react';
import { BiSolidEditAlt } from 'react-icons/bi';
import { motion } from 'framer-motion';

const TaskItem = ({ task }) => {
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(task.title);
  const [editedPriority, setEditedPriority] = useState(task.priority);

  const handleToggle = () => {
    dispatch(toggleTask(task.id));
    toast.info(`Task marked as ${task.completed ? 'pending' : 'completed'}`);
  };

  const handleDelete = () => {
    dispatch(deleteTask(task.id));
    toast.error('Task deleted');
  };

  const handleEdit = () => {
    if (!editedTitle.trim()) return toast.warning('Title cannot be empty');
    dispatch(editTask({ id: task.id, title: editedTitle, priority: editedPriority }));
    toast.success('Task updated');
    setIsEditing(false);
  };

  const priorityColors = {
    High: {
      bg: 'bg-red-500',
      shadow: 'rgba(239, 68, 68, 0.4)' // red-500
    },
    Medium: {
      bg: 'bg-yellow-500',
      shadow: 'rgba(234, 179, 8, 0.4)' // yellow-500
    },
    Low: {
      bg: 'bg-green-500',
      shadow: 'rgba(34, 197, 94, 0.4)' // green-500
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).toUpperCase();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`bg-zinc-800 overflow-hidden relative rounded-lg p-4 mb-3 ${task.completed ? 'opacity-70' : ''}`}
    >
      <span
        className={`design_circle absolute w-20 h-20 rounded-full right-0 top-0
    ${priorityColors[task.priority].bg} opacity-40 blur-2xl pointer-events-none`}
        style={{
          boxShadow: `-100px 0 0px 30px ${priorityColors[task.priority].shadow}`
        }}
      ></span>

      <div className="flex justify-between items-start">
        <div className="flex-1 pr-4">
          <div className="flex items-center mb-2">
            <input
              type="checkbox"
              checked={task.completed}
              onChange={handleToggle}
              className="h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500 mr-2 flex-shrink-0"
            />
            {isEditing ? (
              <div className="flex-1">
                <input
                  type="text"
                  value={editedTitle}
                  onChange={(e) => setEditedTitle(e.target.value)}
                  className="text-gray-200 px-3 py-2 rounded bg-zinc-900/70 focus:outline-none focus:ring-1 focus:ring-blue-700 w-full"
                />
              </div>
            ) : (
              <h3 className={`text-lg font-medium ${task.completed ? 'line-through text-gray-400' : 'text-white'}`}>
                {task.title}
              </h3>
            )}
          </div>
          
          <div className="flex flex-col sm:flex-row sm:items-center text-sm text-gray-400 gap-2">
            <span>{formatDate(task.date)}</span>
            {isEditing ? (
              <select
                value={editedPriority}
                onChange={(e) => setEditedPriority(e.target.value)}
                className="px-2 py-2 rounded text-gray-200 outline-none bg-zinc-700 w-fit"
              >
                <option value="Low" className='bg-zinc-700'>Low</option>
                <option value="Medium" className='bg-zinc-700'>Medium</option>
                <option value="High" className='bg-zinc-700'>High</option>
              </select>
            ) : (
              <span className={`px-3 py-1 rounded-full text-zinc-950 text-xs font-bold w-fit ${priorityColors[task.priority].bg}`}>
                {task.priority}
              </span>
            )}
          </div>

          {/* Mobile Edit Buttons - Show below input on small screens */}
          {isEditing && (
            <div className="flex gap-3 mt-3 justify-end sm:hidden">
              <button 
                onClick={handleEdit} 
                className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-sm transition-colors"
              >
                Save
              </button>
              <button 
                onClick={() => setIsEditing(false)} 
                className="bg-gray-600 hover:bg-gray-700 text-white px-3 py-1 rounded text-sm transition-colors"
              >
                Cancel
              </button>
            </div>
          )}
        </div>

        {/* Desktop/Tablet Action Buttons */}
        <div className="flex flex-col space-y-4 flex-shrink-0">
          {isEditing ? (
            <div className='hidden sm:flex gap-3'>
              <button 
                onClick={handleEdit} 
                className="text-green-400 hover:text-green-600 transition-colors"
              >
                Save
              </button>
              <button 
                onClick={() => setIsEditing(false)} 
                className="text-gray-400 hover:text-gray-200 transition-colors"
              >
                Cancel
              </button>
            </div>
          ) : (
            <button 
              onClick={() => setIsEditing(true)} 
              className="text-gray-300 hover:text-amber-400 transition-colors"
            >
              <BiSolidEditAlt className="text-2xl" />
            </button>
          )}
          <button 
            onClick={handleDelete} 
            className="text-gray-300 hover:text-red-500 flex justify-end transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default TaskItem;