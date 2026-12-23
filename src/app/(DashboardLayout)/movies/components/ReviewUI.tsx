import {Review} from "@/lib/features/reviews/reviewApiSlice";
import {Button, Card, CardActions, CardContent, IconButton, Rating, Typography} from "@mui/material";
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

interface ReviewUIProps {
    review: Review;
}

export default function ReviewUI({review} : ReviewUIProps)
{
    return(<Card sx={{ mb: 3 }}>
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
            <IconButton aria-label="delete" color="error" >
                <DeleteIcon />
            </IconButton>
        </CardActions>
    </Card>)
}