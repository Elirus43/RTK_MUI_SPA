'use client';
import DashboardCard from "@/app/(DashboardLayout)/components/shared/DashboardCard";
import PageContainer from "@/app/(DashboardLayout)/components/container/PageContainer";
import {useParams, useRouter} from "next/navigation";
import MovieDetailsUI from "@/app/(DashboardLayout)/movies/components/MovieDetailsUI";
import {Button, Grid} from "@mui/material";
import {Review} from "@/lib/features/reviews/reviewApiSlice";
import {Movie} from "@/lib/features/movies/movieApiSlice";
import ReviewUI from "@/app/(DashboardLayout)/movies/components/ReviewUI";
import * as React from "react";
import ReviewDlg from "@/app/(DashboardLayout)/movies/components/ReviewDlg";
import ConfirmDialog from "@/app/(DashboardLayout)/components/shared/ConfirmDialog";
import {useEffect, useRef} from "react";
import useDialog from "@/app/(DashboardLayout)/components/hooks/useDialog";
import  {movieApiSlice} from "@/lib/features/movies/movieApiSlice";

const movie:Movie =
    {
        "_id": "6a4e01a1c27dcdbb9cd47b94",
        "title": "The Dark Knight",
        "director": {
            "name": "Christopher Nolan",
            "phoneNo": "099912",
            "_id": "6a4e01a2c27dcdbb9cd47b95"
        },
        "year": 2016,
        "genre": [
            "Adventure",
            "Action"
        ],

    };

const reviews:Review[] = [
        {
            "_id": "6a55298fda484112b33a65ac",
            "movie": "6a4e01a1c27dcdbb9cd47b84",
            "rating": 5,
            "review": "The best batman movie",
        },
        {
            "_id": "6a5542fc75786b87a170efac",
            "movie": "6a4e1dbec27dcdbb9cd47b9a",
            "rating": 4,
            "review": "What a interesting movie",
        },
        {
            "_id": "6a55e3fda341ac64b5238b63",
            "movie": "6a4e1df7c27dcdbb9cd47b9c",
            "rating": 2,
            "review": "Original Troy is better",
        },
        {
            "_id": "6a566cf67372fc7cf7560c2f",
            "movie": "6a4e01a1c27dcdbb9cd47b94",
            "rating": 5,
            "review": "Review One",
        },
        ]

export default function MovieDetailPage() {
    const {id} = useParams<{id: string}>();

    const {movie} = movieApiSlice.useGetAllMoviesQuery(undefined, {
        selectFromResult: ({data}) => ({
            movie: data?.find((movie) => movie._id === id),
        })
    })

    const router = useRouter();
    const {open, setOpen, handleClose} = useDialog();
    const { open:reviewDlgOpen,
        setOpen: reviewDlgSetOpen,
        handleClose:reviewDlgHandleClose} = useDialog();

    const reviewToDeleteRef = useRef<Review|undefined>(undefined);
    const reviewToEditRef = useRef<Review|undefined>(undefined);
    const onDeleteConfirm = () => {
        console.log("Delete Confirm ", reviewToDeleteRef.current);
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