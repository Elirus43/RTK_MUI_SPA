import {Review} from "@/lib/features/reviews/reviewApiSlice";
import {Button, Card, CardActions, CardContent, IconButton, Rating, Typography} from "@mui/material";
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import * as React from "react";

interface ReviewUIProps {
    review: Review;
    editHandler: (review: Review) => void;
    handleShowDeleteDlg: (review: Review) => void;
}

export default function ReviewUI({review, editHandler, handleShowDeleteDlg} : ReviewUIProps)
{
    return(<>
        <Card sx={{ mb: 3 }}>
        <CardContent sx={{ pb: 1 }}>
            <Typography gutterBottom variant="h5" component="div">
                {review.review}
            </Typography>
            <Rating name="half-rating" defaultValue={review.rating} precision={1} />
        </CardContent>
        <CardActions sx={{ pt: 0 }}>
            <IconButton aria-label="edit" color="primary">
                <EditIcon fontSize="small" onClick={() => editHandler(review)}/>
            </IconButton>
            <IconButton aria-label="delete" color="error">
                <DeleteIcon onClick={() => handleShowDeleteDlg(review)}/>
            </IconButton>
        </CardActions>
    </Card>
    </>)
}