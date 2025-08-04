import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { setFilter } from '../features/tasksSlice';

const Header = ({ onAddTask }) => {
  const dispatch = useDispatch();
  const [activeFilter, setActiveFilter] = useState('all');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleFilterChange = (filter) => {
    setActiveFilter(filter);
    dispatch(setFilter(filter));
    setIsMenuOpen(false); // Close menu after selection
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="bg-transparent p-4 border border-gray-700 rounded-xl relative">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo */}
        <div className="flex">
          <h1 className="logo text-3xl">👩‍💻</h1>
          <h1 className="logo text-2xl md:text-3xl text-emerald-400 font-bold">Task Manager.</h1>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex space-x-4">
          <div className="flex space-x-2 bg-zinc-800 p-1 rounded">
            {['all', 'pending', 'completed'].map((filter) => (
              <button
                key={filter}
                onClick={() => handleFilterChange(filter)}
                className={`px-3 py-1 rounded text-sm capitalize transition-colors duration-200 ${
                  activeFilter === filter ? 'bg-zinc-700 text-white' : 'text-zinc-400 hover:text-white'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
          <button
            onClick={onAddTask}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded transition duration-200"
          >
            Add Task
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={toggleMenu}
          className="md:hidden flex flex-col space-y-1 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          aria-label="Toggle menu"
        >
          <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
            isMenuOpen ? 'rotate-45 translate-y-2' : ''
          }`}></span>
          <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
            isMenuOpen ? 'opacity-0' : ''
          }`}></span>
          <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
            isMenuOpen ? '-rotate-45 -translate-y-2' : ''
          }`}></span>
        </button>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="absolute top-full right-0 mt-2 w-64 bg-zinc-800 border border-gray-700 rounded-xl shadow-lg z-50 md:hidden">
            <div className="p-4 space-y-4">
              {/* Filter Buttons */}
              <div className="space-y-2">
                <h3 className="text-sm font-medium text-zinc-300 mb-2">Filter Tasks</h3>
                {['all', 'pending', 'completed'].map((filter) => (
                  <button
                    key={filter}
                    onClick={() => handleFilterChange(filter)}
                    className={`w-full text-left px-3 py-2 rounded text-sm capitalize transition-colors duration-200 ${
                      activeFilter === filter 
                        ? 'bg-zinc-700 text-white' 
                        : 'text-zinc-400 hover:text-white hover:bg-zinc-700'
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>
              
              {/* Divider */}
              <div className="border-t border-gray-700"></div>
              
              {/* Add Task Button */}
              <button
                onClick={() => {
                  onAddTask();
                  setIsMenuOpen(false);
                }}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded transition duration-200"
              >
                Add Task
              </button>
            </div>
          </div>
        )}

        {/* Overlay to close menu when clicking outside */}
        {isMenuOpen && (
          <div 
            className="fixed inset-0 z-40 md:hidden" 
            onClick={() => setIsMenuOpen(false)}
          ></div>
        )}
      </div>
    </header>
  );
};

export default Header;