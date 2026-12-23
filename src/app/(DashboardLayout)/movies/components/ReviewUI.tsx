import {Review} from "@/lib/features/reviews/reviewApiSlice";
import { Card, CardActions, CardContent, IconButton, Rating, Typography} from "@mui/material";
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import ConfirmDialog from "@/app/(DashboardLayout)/components/shared/ConfirmDialog";
import * as React from "react";
import useDialog from "@/app/(DashboardLayout)/components/hooks/useDialog";
import {useRef} from "react";
import ReviewDlg from "@/app/(DashboardLayout)/movies/components/ReviewDlg";
import {Movie} from "@/lib/features/movies/movieApiSlice";

interface ReviewUIProps {
    review: Review;
}

export default function ReviewUI({review} : ReviewUIProps)
{
    const reviewToDeleteRef = useRef<Review|undefined>(undefined);
    const reviewToEditeRef = useRef<Review|undefined>(undefined);

    const {open, setOpen, handleClose} = useDialog();
    const { open:reviewDlgOpen,
        setOpen: reviewDlgSetOpen,
        handleClose:reviewDlgHandleClose} = useDialog();

    const onDeleteConfirm = () => {
        console.log("Delete Confirm ", reviewToDeleteRef.current);
    }
    const handleShowDeleteDlg = (review:Review) => {
        reviewToDeleteRef.current = review;
        setOpen(true);
    }
    const editHandler = (review: Review) => {
        console.log("Review to Edit ", review);
        reviewToEditeRef.current = review;
        reviewDlgSetOpen(true);
    }
    return(<>
        <ReviewDlg open={reviewDlgOpen} handleClose={reviewDlgHandleClose} reviewToEdit={reviewToEditeRef.current}/>

        <ConfirmDialog title={"Delete Review"}
                       content ={"Are you sure you want to delete Review?"}
                       open={open}
                       onConfirm={onDeleteConfirm}
                       handleClose={handleClose} />

        <Card sx={{ mb: 3 }}>
        <CardContent sx={{ pb: 1 }}>
            <Typography gutterBottom variant="h5" component="div">
                {review.review}
            </Typography>
            <Rating name="half-rating" defaultValue={review.rating} precision={1} />
        </CardContent>
        <CardActions sx={{ pt: 0 }}>
            <IconButton aria-label="edit" color="primary">
                <EditIcon fontSize="small" />
            </IconButton>
            <IconButton aria-label="delete" color="error">
                <DeleteIcon onClick={() => handleShowDeleteDlg(review)}/>
            </IconButton>
        </CardActions>
    </Card>
    </>)
}