import {
    useDeleteTodosMutation,
    useGetTodosQuery,
    useSaveTodosMutation,
    useUpdateTodosMutation
} from "@/lib/todos/todoApiSlice";
import styles from "@/app/components/quotes/Quotes.module.css";
import {addTodo, deleteTodo, updateTodo} from "@/lib/todos/todoSlice";
import {Todo, TodoEntry, TodoItem} from "@/app/(DashboardLayout)/rtk-query/component/TodoWithReducer";

export default function TodoRtkQuery() {
    const {data: todos, isError, isLoading, isSuccess, refetch} = useGetTodosQuery(undefined);  // single input, single output
    const [deleteTodo, result] = useDeleteTodosMutation();
    const [saveTodo, saveTodoResult] = useSaveTodosMutation();
    const [updateTodo, updateTodoResult] = useUpdateTodosMutation();

    const addTodoHandler = (title: string) => {
        console.log('Add Todo ', title);
        const newTodo:Todo = {
            title,
            completed: true,
        }
        saveTodo(newTodo);
    };
    const onDeleteHandler = (todo: Todo) => {
        console.log('Delete todo ', todo);
        deleteTodo(todo);
    }
    const onUpdateTodoHandler = (todo: Todo) => {
        console.log('Update todo ', todo);
        updateTodo(todo)
            .then((data) => {
                console.log('Todo Update ', data);
            })
    };
    if (isError) {
        return (
            <div>
                <h1>There was an error!!!</h1>
            </div>
        );
    }
    if (isLoading) {
        return (
            <div>
                <h1>Loading...</h1>
            </div>
        );
    }

    const refetchHandler= () => {
        refetch();
    }

    console.log('is success ', isSuccess, 'Data ', todos);
    if (isSuccess) {
        return(<div>
            <div>
                <button type='button' onClick={refetchHandler}>Refetch</button>
            </div>
            <TodoEntry onAddTodo={addTodoHandler}/>
            {
                todos.data.map(td => <TodoItem key={td._id}
                                               todo={td}
                                               onDeleteTodo={onDeleteHandler}
                                               onUpdateTodo={onUpdateTodoHandler}
                />)
            }
            </div>)

    }
}