import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { setFilter } from '../features/tasksSlice';

const Header = ({ onAddTask }) => {
  const dispatch = useDispatch();
  const [activeFilter, setActiveFilter] = useState('all');

  const handleFilterChange = (filter) => {
    setActiveFilter(filter);
    dispatch(setFilter(filter));
  };

  return (
    <header className="bg-transparent p-4 border border-gray-700 rounded-xl ">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex">
          <h1 className="logo text-3xl">👩‍💻</h1>
          <h1 className="logo text-3xl text-emerald-400 font-bold">Task Manager.</h1>
        </div>
        <div className="flex space-x-4">
          <div className="flex space-x-2 bg-zinc-800 p-1 rounded">
            {['all', 'pending', 'completed'].map((filter) => (
              <button
                key={filter}
                onClick={() => handleFilterChange(filter)}
                className={`px-3 py-1 rounded text-sm capitalize ${activeFilter === filter ? 'bg-zinc-700 text-white' : 'text-zinc-400'}`}
              >
                {filter}
              </button>
            ))}
          </div>
          <button
            onClick={onAddTask}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded transition duration-200 "
          >
            Add Task
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;