import { createSlice } from '@reduxjs/toolkit';
import { v4 as uuidv4 } from 'uuid';

const initialState = {
    tasks: JSON.parse(localStorage.getItem('tasks')) || [],
    filter: 'all',
};

export const tasksSlice = createSlice({
    name: 'tasks',
    initialState,
    reducers: {
        addTask: (state, action) => {
            const newTask = {
                id: uuidv4(),
                title: action.payload.title,
                priority: action.payload.priority,
                completed: false,
                date: new Date().toISOString(),
            };
            state.tasks.push(newTask);
            localStorage.setItem('tasks', JSON.stringify(state.tasks));
        },
        toggleTask: (state, action) => {
            const task = state.tasks.find(task => task.id === action.payload);
            if (task) {
                task.completed = !task.completed;
                localStorage.setItem('tasks', JSON.stringify(state.tasks));
            }
        },
        deleteTask: (state, action) => {
            state.tasks = state.tasks.filter(task => task.id !== action.payload);
            localStorage.setItem('tasks', JSON.stringify(state.tasks));
        },
        setFilter: (state, action) => {
            state.filter = action.payload;
        },
        editTask: (state, action) => {
            const {id, title, priority} = action.payload;
            const task = state.tasks.find(task => task.id === id);
            if(task){
                task.title = title;
                task.priority = priority;
                localStorage.setItem('tasks', JSON.stringify(state.tasks));
            }
        }
    },
});

export const { addTask, toggleTask, deleteTask, setFilter, editTask } = tasksSlice.actions;

export default tasksSlice.reducer;