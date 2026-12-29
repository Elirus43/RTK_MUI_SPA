'use client';
import DashboardCard from "@/app/(DashboardLayout)/components/shared/DashboardCard";
import PageContainer from "@/app/(DashboardLayout)/components/container/PageContainer";
import {useParams, useRouter} from "next/navigation";
import MovieDetailsUI from "@/app/(DashboardLayout)/movies/components/MovieDetailsUI";
import {Button, Grid} from "@mui/material";
import {Review, useDeleteReviewsMutation, useGetAllReviewsByMovieIdQuery} from "@/lib/features/reviews/reviewApiSlice";
import {Movie, useGetAllMoviesQuery} from "@/lib/features/movies/movieApiSlice";
import ReviewUI from "@/app/(DashboardLayout)/movies/components/ReviewUI";
import * as React from "react";
import ReviewDlg from "@/app/(DashboardLayout)/movies/components/ReviewDlg";
import ConfirmDialog from "@/app/(DashboardLayout)/components/shared/ConfirmDialog";
import {useEffect, useRef} from "react";
import useDialog from "@/app/(DashboardLayout)/components/hooks/useDialog";
import  {movieApiSlice} from "@/lib/features/movies/movieApiSlice";
import withAuth from "@/lib/features/auth/withAuth";

function MovieDetailPage() {
    const {id} = useParams<{id: string}>();

    const {movie} = movieApiSlice.useGetAllMoviesQuery(undefined, {
        selectFromResult: ({data}) => ({
            movie: data?.find((movie) => movie._id === id),
        })
    });

    const [deleteReview, deleteReviewResult] = useDeleteReviewsMutation();

    const {data: reviews=[], isError, isLoading, isSuccess, refetch} = useGetAllReviewsByMovieIdQuery(id);

    const router = useRouter();
    const {open, setOpen, handleClose} = useDialog();
    const { open:reviewDlgOpen,
        setOpen: reviewDlgSetOpen,
        handleClose:reviewDlgHandleClose} = useDialog();

    const reviewToDeleteRef = useRef<Review|undefined>(undefined);
    const reviewToEditRef = useRef<Review|undefined>(undefined);

    const onDeleteConfirm = () => {
        console.log("Delete Confirm ", reviewToDeleteRef.current);
        deleteReview(reviewToDeleteRef.current as Review);
    }
    const handleShowDeleteDlg = (review:Review) => {
        reviewToDeleteRef.current = review;
        setOpen(true);
    }
    const editHandler = (review: Review) => {
        console.log("Review to Edit ", review);
        reviewToEditRef.current = review;
        reviewDlgSetOpen(true);
    }
    const newReviewHandler = () => {
        reviewToEditRef.current = undefined;
        reviewDlgSetOpen(true);
    }

    const handleBack = () => {
        router.push("/movies ");
    }

    return(
        <PageContainer title="Movie Page" description="this is Movie page">
            <DashboardCard title="Movie Page">

                <Button variant="contained"
                        type="button" onClick={handleBack}
                        sx={{ mb: 2 }}>Back</Button>

                <Grid container spacing={2}>
                    <Grid size={6}>
                        {
                            movie && <MovieDetailsUI movie={movie as Movie}/>
                        }
                    </Grid>
                    <Grid size={6}>
                        <ReviewDlg open={reviewDlgOpen}
                                   movieId={id}
                                   handleClose={reviewDlgHandleClose}
                                   reviewToEdit={reviewToEditRef.current}/>

                        <ConfirmDialog title={"Delete Review"}
                                       content ={"Are you sure you want to delete Review?"}
                                       open={open}
                                       onConfirm={onDeleteConfirm}
                                       handleClose={handleClose} />

                        <Button variant="contained"
                                type="button" onClick={newReviewHandler}
                                sx={{ mb: 2 }}>New Review</Button>

                        {reviews.map(review => (
                            <ReviewUI
                                key={review._id}
                                review={review}
                                editHandler={editHandler}
                                handleShowDeleteDlg={handleShowDeleteDlg}
                            />
                        ))}

                    </Grid>
                </Grid>
            </DashboardCard>
        </PageContainer>
    );
}
const AuthMovieDetail = withAuth(MovieDetailPage);
export default AuthMovieDetail;