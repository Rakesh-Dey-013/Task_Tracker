import { useSelector } from 'react-redux';
import TaskItem from './TaskItem';

const TaskList = () => {
    const { tasks, filter } = useSelector((state) => state.tasks);

    const filteredTasks = tasks.filter((task) => {
        if (filter === 'all') return true;
        if (filter === 'completed') return task.completed;
        if (filter === 'pending') return !task.completed;
        return true;
    });

    const sortedTasks = [...filteredTasks].sort((a, b) => new Date(b.date) - new Date(a.date));

    return (
        <div className="mt-6">
            {sortedTasks.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                    No tasks found. Add a new task to get started!
                </div>
            ) : (
                sortedTasks.map((task) => <TaskItem key={task.id} task={task} />)
            )}
        </div>
    );
};

export default TaskList;