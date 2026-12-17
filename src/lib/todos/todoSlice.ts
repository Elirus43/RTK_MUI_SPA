import { createAppSlice } from "@/lib/createAppSlice";
import type {PayloadAction} from "@reduxjs/toolkit";

export interface Todo
{
    _id?: number|string;
    title: string;
    completed: boolean;
}

export interface TodoState {
    todos: Todo[]
}

const initTodos:Todo[] = [
    {
        _id:1,
        title:'Task 1',
        completed:true
    },
    {
        _id:2,
        title:'Task 2',
        completed:true
    },
    {
        _id:3,
        title:'Task 3',
        completed:true
    },

]

const initialState: TodoState = {
    todos: initTodos
};

export const todoSlice = createAppSlice({
    name: "todo",
    initialState,

    reducers: (create) => ({
        addTodo: create.reducer(
        (state, action: PayloadAction<Todo>) => {
            state.todos.push(action.payload);
        }
    ),
        deleteTodo: create.reducer(
        (state, action: PayloadAction<Todo>) => {
            state.todos = state.todos.filter(td => td._id !== action.payload._id);
    }
),
        updateTodo: create.reducer(
        (state, action: PayloadAction<Todo>) => {
            state.todos = state.todos.map(td => td._id === action.payload._id ? action.payload : td);
    }
    ),
}),

    selectors: {
        selectTodo: (state) => state.todos,
        selectTodoCount: (state) => state.todos.length,
    },
});

// Action creators are generated for each case reducer function.
export const { addTodo, deleteTodo, updateTodo } = todoSlice.actions;

// Selectors returned by `slice.selectors` take the root state as their first argument.
export const { selectTodo, selectTodoCount} = todoSlice.selectors;

