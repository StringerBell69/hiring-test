import { useState } from 'react';
import { Button, TextField, List, ListItem, ListItemText, Checkbox, Typography } from '@mui/material';
import { Plus, Trash2 } from 'lucide-react';
import type { Todo } from '../../types';
import './TodoList.css';

export default function ToDoList() {
    const [todos, setTodos] = useState<Todo[]>([]);
    const [newTodo, setNewTodo] = useState('');
    const [searchTerm, setSearchTerm] = useState('');

    const addTodo = () => {
        if (newTodo.trim() === '') {
            return;
        }

        const newTodoItem = {
            id: Math.random(),
            content: newTodo,
            done: false,
        };

        const updatedTodos = [...todos, newTodoItem];
        setTodos(updatedTodos);
        setNewTodo('');
    };

    const removeTodo = (id: number) => {
        const updatedTodos = todos.filter((todo) => todo.id !== id);
        setTodos(updatedTodos);
    };

    const toggleComplete = (id: number) => {
        const updatedTodos = todos.map((todo) => {
            if (todo.id === id) {
                return { ...todo, done: !todo.done };
            }
            return todo;
        });
        setTodos(updatedTodos);
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            addTodo();
        }
    };

    const total = todos.length;
    const completed = todos.filter((t) => t.done).length;

    const filteredTodos = todos.filter((todo) =>
        todo.content.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="todo__container">
            <Typography variant="h5" className="todo__header">
                Todo List
            </Typography>

            <div className="todo__stats">
                <Typography variant="body2" className="todo__stats__text">Total: {total}</Typography>
                <Typography variant="body2" className="todo__stats__text">Completed: {completed}</Typography>
                <Typography variant="body2" className="todo__stats__text">Found: {filteredTodos.length}</Typography>
            </div>

            <div className="todo__input__container">
                <TextField
                    label="Search todos..."
                    variant="outlined"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    fullWidth
                    size="small"
                />
            </div>

            <div className="todo__input__container todo__add__container">
                <TextField
                    label="New Todo"
                    variant="outlined"
                    value={newTodo}
                    onChange={(e) => setNewTodo(e.target.value)}
                    onKeyDown={handleKeyPress}
                    fullWidth
                    size="small"
                />
                <Button
                    variant="contained"
                    onClick={addTodo}
                    className="todo__add__button"
                >
                    <Plus size={16} />
                </Button>
            </div>

            <List className="todo__list">
                {filteredTodos.length === 0 ? (
                    <Typography className="todo__empty__message">No items found</Typography>
                ) : (
                    filteredTodos.map((todo) => (
                        <ListItem
                            key={todo.id}
                            className="todo__item"
                            secondaryAction={
                                <Button
                                    onClick={() => removeTodo(todo.id)}
                                    size="small"
                                    className="todo__delete__button"
                                >
                                    <Trash2 size={16} />
                                </Button>
                            }
                        >
                            <Checkbox
                                checked={todo.done}
                                onChange={() => toggleComplete(todo.id)}
                                className="todo__checkbox"
                            />
                            <ListItemText
                                primary={todo.content}
                                className={todo.done ? 'todo__text__completed' : 'todo__text'}
                            />
                        </ListItem>
                    ))
                )}
            </List>
        </div>
    );
}
