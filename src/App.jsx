import { useState } from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Header from './components/Header';
import TaskList from './features/TaskList';
import TaskForm from './features/TaskForm';
import './styles/index.css';


function App() {
  const [showTaskForm, setShowTaskForm] = useState(false);

  return (
    <div className="min-h-screen bg-zinc-900 text-white p-5">
      <Header onAddTask={() => setShowTaskForm(true)} />
      <main className="container mx-auto p-4">
        <TaskList />
      </main>
      {showTaskForm && <TaskForm onClose={() => setShowTaskForm(false)} />}
      <ToastContainer
        position="bottom-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
      />
    </div>
  );
}

export default App;