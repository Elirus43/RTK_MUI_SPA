'use client';
import DashboardCard from "@/app/(DashboardLayout)/components/shared/DashboardCard";
import PageContainer from "@/app/(DashboardLayout)/components/container/PageContainer";
import MovieList from "@/app/(DashboardLayout)/movies/components/MovieList";
import * as React from "react";
import {useGetAllMoviesQuery, useSaveMoviesMutation} from "@/lib/features/movies/movieApiSlice";
import useAuth from "@/lib/hooks/useAuth";
import withAuth from "@/lib/features/auth/withAuth";

function MoviesPage() {
    const isLogin = useAuth();
    const {data: movies=[], isError, isLoading, isSuccess, refetch} = useGetAllMoviesQuery(undefined, {
        skip: !isLogin,
    });

    return(
        <PageContainer title="Movie Page" description="this is Movie page">
            <DashboardCard title="Movie Page">

                <MovieList movies={movies}  />
            </DashboardCard>
        </PageContainer>
    );
}
const AuthMovies = withAuth(MoviesPage);
export default AuthMovies;
