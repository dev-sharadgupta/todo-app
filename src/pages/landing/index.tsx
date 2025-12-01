import React, { useEffect, useState } from 'react'
import { Check, SquarePenIcon, Trash2Icon, X } from 'lucide-react';

interface Todo {
    id: string;
    text: string;
    completed: boolean;
    createdAt: number;
    dueDate?: string;
}

type FilterType = 'all' | 'active' | 'completed';

const TodoApp = () => {
    // const [todos, setTodos] = useState<Todo[]>([]);  // initial state when not using localstorage
    const [todos, setTodos] = useState<Todo[]>(() => {
        const stored = localStorage.getItem('todos');
        return stored ? JSON.parse(stored) : [];
    });
    const [inputValue, setInputValue] = useState('');
    const [dueDate, setDueDate] = useState('');
    const [filter, setFilter] = useState<FilterType>('all');
    const [editingId, setEditingId] = useState<string | null>(null);
    const [editValue, setEditingValue] = useState('');
    const [editDueDate, setEditDueDate] = useState('')

    // Set the Todo into the localStorage
    useEffect(() => {
        localStorage.setItem('todos', JSON.stringify(todos))
    }, [todos]);  //whenever the todos change it will set using the useEffect

    /* Add Todo */
    const addTodo = (e: React.MouseEvent | React.KeyboardEvent) => {
        e.preventDefault();
        if (!inputValue.trim()) {
            return;
        }

        const newTodo: Todo = {
            id: Date.now().toString(),
            text: inputValue.trim(),
            completed: false,
            createdAt: Date.now(),
            dueDate: dueDate || undefined,
        };

        setTodos([newTodo, ...todos]);
        setInputValue('');
        setDueDate('');
    }

    /* Toggle Complete Todo */
    const toggleComplete = (id: string) => {
        setTodos(todos.map(todo =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        ));
    }

    /* Filter Todos */
    const filteredTodos = todos.filter(todo => {
        if (filter === 'active') return !todo.completed;
        if (filter === 'completed') return todo.completed;
        return true;
    });

    /* Count the Filer Todo */
    const countFilter = {
        total: todos.length,
        active: todos.filter(t => !t.completed).length,
        completed: todos.filter(t => t.completed).length,
    }

    /* Edit Todo */
    const EditTodo = (id: string) => {
        const todo = todos.find(t => t.id === id);
        if (!todo) return;
        setEditingId(todo.id);
        setEditingValue(todo.text);
        setEditDueDate(todo.dueDate || '');
    }

    /* Save the Edit Todo */
    const saveEdit = (id: string) => {
        if (!editValue.trim()) return;
        setTodos(todos.map(todo =>
            todo.id === id ? { ...todo, text: editValue.trim(), dueDate: editDueDate || undefined } : todo
        ));
        setEditingId(null);
        setEditingValue('');
        setEditDueDate('');
    }

    /* Cancal Edit Todo */
    const cancelEdit = () => {
        setEditingId(null);
        setEditingValue('');
        setEditDueDate('');
    }

    /* Delete Todo */
    const deleteTodo = (id: string) => {
        setTodos(todos.filter(todo => todo.id !== id))
    }

    /* Format Date & Over Due*/
    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        const now = new Date();
        const isOverDue = date < now;

        return {
            formatted: date.toLocaleString('en-US', {
                month: 'short',
                day: '2-digit',
                hour: 'numeric',
                minute: '2-digit',
            }),
            isOverDue,
        }
    }

    return (
        <div className='min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 py-8 px-4'>
            <div className='max-w-2xl mx-auto'>
                <div className='bg-white rounded-lg shadow-xl p-6'>
                    {/* Header */}
                    <h1 className='text-3xl font-bold text-gray-800 text-center mb-2'>Todo App</h1>

                    {/* Body */}
                    <div className='mb-6'>
                        {/* Input Field */}
                        <div className='flex flex-col gap-2'>
                            <input
                                type='text'
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                        e.preventDefault();
                                        addTodo(e);
                                    }
                                }}
                                placeholder='Add a new todo.....'
                                className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500'
                            />

                            <div className='flex gap-2 justify-between'>
                                {/* Due Date */}
                                <input
                                    type='datetime-local'
                                    value={dueDate}
                                    onChange={(e) => setDueDate(e.target.value)}
                                    className='w-[65%] px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500'
                                />

                                {/* Add Button */}
                                <button
                                    onClick={addTodo}
                                    className='px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium'
                                >
                                    Add
                                </button>
                            </div>


                        </div>


                        {/* Filter Buttons */}
                        <div className='flex gap-2 mt-2 mb-4 '>
                            <button
                                onClick={() => setFilter('all')}
                                className={`px-4 py-2 rounded-lg font-medium transition-colors ${filter === 'all'
                                    ? 'bg-blue-500 text-white'
                                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                    }`}>
                                All ({countFilter.total})
                            </button>
                            <button
                                onClick={() => setFilter('active')}
                                className={`px-4 py-2 rounded-lg font-medium transition-colors ${filter === 'active'
                                    ? 'bg-blue-500 text-white'
                                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                    }`}>
                                Active ({countFilter.active})
                            </button>
                            <button
                                onClick={() => setFilter('completed')}
                                className={`px-4 py-2 rounded-lg font-medium transition-colors ${filter === 'completed'
                                    ? 'bg-blue-500 text-white'
                                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                    }`}>
                                Completed ({countFilter.completed})
                            </button>
                        </div>

                        {/* Todo List */}
                        <div className='space-y-2 mt-2'>
                            {/* If No Todo in the list */}
                            {filteredTodos.length === 0 ? (
                                <p className="text-gray-500 text-center p-6">No todos yet</p>
                            ) : (
                                filteredTodos.map(todo => (
                                    <div
                                        key={todo.id}
                                        className='flex flex-col gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors'
                                    >
                                        <div className='flex items-center gap-3'>
                                            <input
                                                type='checkbox'
                                                checked={todo.completed}
                                                onChange={() => toggleComplete(todo.id)}
                                                className='w-5 h-5 rounded cursor-pointer'
                                            />

                                            {editingId === todo.id ? (
                                                <input
                                                    type="text"
                                                    value={editValue}
                                                    onChange={(e) => setEditingValue(e.target.value)}
                                                    onKeyDown={(e) => {
                                                        if (e.key === 'Enter') saveEdit(todo.id);
                                                        if (e.key === 'Escape') cancelEdit();
                                                    }}
                                                    className='w-full flex-1 px-3 py-1 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500'
                                                    autoFocus
                                                />
                                            ) : (
                                                <span className={`flex-1 ${todo.completed
                                                    ? 'line-through text-gray-500'
                                                    : 'text-gray-800'
                                                    }`}>
                                                    {todo.text}
                                                </span>
                                            )}


                                            <div className='flex gap-2'>
                                                {editingId === todo.id ?
                                                    (
                                                        <>
                                                            <button
                                                                onClick={() => saveEdit(todo.id)}
                                                                className='p-1 text-blue-600 hover:bg-blue-100 rounded'
                                                            >
                                                                <Check size={18} />
                                                            </button>
                                                            <button
                                                                onClick={cancelEdit}
                                                                className='p-1 text-red-600 hover:bg-red-200 rounded'
                                                            >
                                                                <X size={18} />
                                                            </button>
                                                        </>
                                                    ) : (
                                                        <>
                                                            <button
                                                                onClick={() => EditTodo(todo.id)}
                                                                className='p-1 text-blue-600 hover:bg-blue-100 rounded'
                                                            >
                                                                <SquarePenIcon size={18} />
                                                            </button>
                                                            <button
                                                                onClick={() => deleteTodo(todo.id)}
                                                                className='p-1 text-red-600 hover:bg-red-100 rounded'
                                                            >
                                                                <Trash2Icon size={18} />
                                                            </button>
                                                        </>
                                                    )}

                                            </div>
                                        </div>
                                        {/* Due Date */}
                                        {editingId === todo.id ? (
                                            <input
                                                type='datetime-local'
                                                value={editDueDate}
                                                onChange={(e) => setEditDueDate(e.target.value)}
                                                className='w-[65%] ml-8 px-3 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500'
                                            />
                                        ) : (
                                            todo.dueDate && (
                                                <div className='ml-8'>
                                                    <span
                                                        className={`text-sm ${formatDate(todo.dueDate).isOverDue
                                                            ? 'text-red-600 font-medium'
                                                            : 'text-gray-600'
                                                            }
                                                    `}
                                                    >
                                                        {formatDate(todo.dueDate).isOverDue ? 'Overdue' : 'Due'} : {formatDate(todo.dueDate).formatted}
                                                    </span>
                                                </div>
                                            )
                                        )}
                                    </div>

                                )
                                ))}
                        </div>
                    </div>
                </div>
            </div>
        </div >
    )
}

export default TodoApp
