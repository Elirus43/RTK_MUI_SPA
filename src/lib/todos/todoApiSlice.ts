import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import {BASE_API} from "@/util/config";
import {ApiResponse} from "@/util/ApiResponse";

export interface Todo
{
    _id?: number|string;
    title: string;
    completed: boolean;
}

export const todoApiSlice = createApi({
    baseQuery: fetchBaseQuery({ baseUrl: BASE_API }),
    reducerPath: "api",
    refetchOnFocus: false,
    refetchOnReconnect: false,
    // Tag types are used for caching and invalidation.
    tagTypes: ["Todos", "Movies", "Reviews"],
    endpoints: (build) => ({
        getTodos: build.query<ApiResponse<Todo[]>, undefined>({      // Query has given generics including two para (ApiResponse, Input)
            query: () => `/api/todos`,
            // `providesTags` determines which 'tag' is attached to the
            // cached data returned by the query.
            providesTags: (result, error, id) => [{ type: "Todos", id }],
        }),
        //Pessimistic
        saveTodos: build.mutation<ApiResponse<Todo>, Todo>({
            query: (todo:Todo) => ({
                url: `/api/todos`,
                method: "POST",
                body: todo,
            }),
            // invalidatesTags: ["Todos"]
            // Optimistic update
            async onQueryStarted(todo, {dispatch, queryFulfilled} ) {
                try {
                    const {data: savedTodo} = await queryFulfilled
                    const saveResult = dispatch (
                        todoApiSlice.util.updateQueryData('getTodos', undefined, (draft) => {
                            draft.data.push(savedTodo.data);
                        }),
                    )
                } catch {

                }
            },
        }),
        deleteTodos: build.mutation<ApiResponse<Todo>, Todo>({
            query: (todo:Todo) => ({
                url: `/api/todos/${todo._id}`,
                method: "DELETE"
            }),
            // invalidatesTags: ["Todos"]

            // Optimistic update
            async onQueryStarted(todo, {dispatch, queryFulfilled} ) {
                const deleteResult = dispatch (
                    todoApiSlice.util.updateQueryData('getTodos', undefined, (draft) => {
                        draft.data = draft.data.filter(td => td._id !== todo._id);
                    })
                )
                try {
                    await queryFulfilled
                } catch {
                    deleteResult.undo()
                }
            },
        }),
        updateTodos: build.mutation<ApiResponse<Todo>, Todo>({
            query: (todo:Todo) => ({
                url: `/api/todos/${todo._id}`,
                method: "PUT",
                body: todo,
            }),
            // invalidatesTags: ["Todos"]

            // Optimistic update
            async onQueryStarted(todo, {dispatch, queryFulfilled} ) {
                const updateResult = dispatch (
                    todoApiSlice.util.updateQueryData('getTodos', undefined, (draft) => {
                        draft.data = draft.data.map(td => td._id == todo._id ? todo : td);
                    })
                )
                try {
                    await queryFulfilled
                } catch {
                    updateResult.undo()
                }
            },
        }),
    }),
});
export const { useGetTodosQuery, useSaveTodosMutation, useDeleteTodosMutation, useUpdateTodosMutation } = todoApiSlice;
