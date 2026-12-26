import {todoApiSlice} from "@/lib/todos/todoApiSlice";
import {ApiResponse} from "@/util/ApiResponse";
import {Movie} from "@/lib/features/movies/movieApiSlice";

export interface Review {
    _id?: string,
    movie: string,
    rating: number,
    review: string,
}
export const reviewApiSlice  = todoApiSlice.injectEndpoints({
    endpoints: (build) => ({
        getAllReviewsByMovieId: build.query <Review[], string>({
            query: (movieId: string) => `/api/reviews/movies/${movieId} `,
            transformResponse: (response: ApiResponse<Review[] >, ) : Array<Review> => response.data,
            providesTags: (result, error, id) => [{ type: "Reviews", id }],
        }),
        // saveMovies: build.mutation<ApiResponse<Movie>, Movie>({
        //     query: (movie:Movie) => ({
        //         url: `/api/movies`,
        //         method: "POST",
        //         body: movie,
        //     }),
        //     // invalidatesTags: ["Todos"]
        //     // Optimistic update
        //     async onQueryStarted(movie, {dispatch, queryFulfilled} ) {
        //         try {
        //             const {data: savedMovie} = await queryFulfilled
        //             const saveResult = dispatch (
        //                 movieApiSlice.util.updateQueryData('getAllMovies', undefined, (draft) => {
        //                     draft.push(savedMovie.data);
        //                     return draft
        //                 }),
        //             )
        //         } catch {
        //
        //         }
        //     },
        // }),
        // updateMovies: build.mutation<ApiResponse<Movie>, Movie>({
        //     query: (movie:Movie) => ({
        //         url: `/api/movies/${movie._id}`,
        //         method: "PUT",
        //         body: movie,
        //     }),
        //     // invalidatesTags: ["Todos"]
        //
        //     // Optimistic update
        //     async onQueryStarted(movie, {dispatch, queryFulfilled} ) {
        //         const updateResult = dispatch (
        //             movieApiSlice.util.updateQueryData('getAllMovies', undefined, (draft) => {
        //                 return draft.map(mv => mv._id == movie._id ? movie : mv);
        //             })
        //         )
        //         try {
        //             await queryFulfilled
        //         } catch {
        //             updateResult.undo()
        //         }
        //     },
        // }),
        // deleteMovies: build.mutation<ApiResponse<Movie>, Movie>({
        //     query: (movie:Movie) => ({
        //         url: `/api/movies/${movie._id}`,
        //         method: "DELETE"
        //     }),
        //     // invalidatesTags: ["Todos"]
        //
        //     // Optimistic update
        //     async onQueryStarted(movie, {dispatch, queryFulfilled} ) {
        //         const deleteResult = dispatch (
        //             movieApiSlice.util.updateQueryData('getAllMovies', undefined, (draft) => {
        //                 return draft.filter(mv => mv._id !== movie._id);
        //             })
        //         )
        //         try {
        //             await queryFulfilled
        //         } catch {
        //             deleteResult.undo()
        //         }
        //     },
        // })
    }),
    overrideExisting: false,
})
export const {
    useGetAllReviewsByMovieIdQuery,
    // useSaveMoviesMutation,
    // useUpdateMoviesMutation,
    // useDeleteMoviesMutation,
} = reviewApiSlice;