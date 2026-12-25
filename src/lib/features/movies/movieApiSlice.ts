import {Todo, todoApiSlice} from "@/lib/todos/todoApiSlice";
import {ApiResponse} from "@/util/ApiResponse";

export interface Director
{
    _id?: string,
    name: string,
    phoneNo?: string,
}
export interface Movie
{
    _id?: string,
    title:string,
    director:Director,
    year:number,
    genre:string[],
}
export const movieApiSlice  = todoApiSlice.injectEndpoints({
    endpoints: (build) => ({
        getAllMovies: build.query <Movie[], undefined>({      // Query has given generics including two para (ApiResponse, Input)
            query: () => `/api/movies `,
            transformResponse: (response: ApiResponse<Movie[] >, ) : Array<Movie> => response.data,
            providesTags: (result, error, id) => [{ type: "Movies", id }],
        }),
        saveMovies: build.mutation<ApiResponse<Movie>, Movie>({
            query: (movie:Movie) => ({
                url: `/api/movies`,
                method: "POST",
                body: movie,
            }),
            // invalidatesTags: ["Todos"]
            // Optimistic update
            async onQueryStarted(movie, {dispatch, queryFulfilled} ) {
                try {
                    const {data: savedMovie} = await queryFulfilled
                    const saveResult = dispatch (
                        movieApiSlice.util.updateQueryData('getAllMovies', undefined, (draft) => {
                            draft.push(savedMovie.data);
                            return draft
                        }),
                    )
                } catch {

                }
            },
        }),
        updateMovies: build.mutation<ApiResponse<Movie>, Movie>({
            query: (movie:Movie) => ({
                url: `/api/movies/${movie._id}`,
                method: "PUT",
                body: movie,
            }),
            // invalidatesTags: ["Todos"]

            // Optimistic update
            async onQueryStarted(movie, {dispatch, queryFulfilled} ) {
                const updateResult = dispatch (
                    movieApiSlice.util.updateQueryData('getAllMovies', undefined, (draft) => {
                        return draft.map(mv => mv._id == movie._id ? movie : mv);
                    })
                )
                try {
                    await queryFulfilled
                } catch {
                    updateResult.undo()
                }
            },
        }),
        deleteMovies: build.mutation<ApiResponse<Movie>, Movie>({
            query: (movie:Movie) => ({
                url: `/api/movies/${movie._id}`,
                method: "DELETE"
            }),
            // invalidatesTags: ["Todos"]

            // Optimistic update
            async onQueryStarted(movie, {dispatch, queryFulfilled} ) {
                const deleteResult = dispatch (
                    movieApiSlice.util.updateQueryData('getAllMovies', undefined, (draft) => {
                        return draft.filter(mv => mv._id !== movie._id);
                    })
                )
                try {
                    await queryFulfilled
                } catch {
                    deleteResult.undo()
                }
            },
        })
    }),
    overrideExisting: false,
})
export const {
    useGetAllMoviesQuery,
    useSaveMoviesMutation,
    useUpdateMoviesMutation,
    useDeleteMoviesMutation,
     } = movieApiSlice;
