import {Review, useSaveReviewsMutation, useUpdateReviewsMutation} from "@/lib/features/reviews/reviewApiSlice";
import {Controller, useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {ReviewFormData, ReviewSchema} from "@/lib/schema/reviewSchema";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import {Box, FormHelperText, Rating, TextField} from "@mui/material";
import Button from "@mui/material/Button";
import DialogActions from "@mui/material/DialogActions";
import * as React from "react";
import {useEffect, useRef} from "react";

interface ReviewDlgProps {
    open: boolean,
    handleClose: () => void,
    reviewToEdit?: Review;
    movieId: string;
}

export default function ReviewDlg({open, handleClose, reviewToEdit, movieId}: ReviewDlgProps)
{
    const [saveReview, saveReviewResult] = useSaveReviewsMutation();
    const [updateReview, updateReviewResult] = useUpdateReviewsMutation();
    const defaultReviewValue = {
        _id: reviewToEdit?._id?? "",
        rating: reviewToEdit?.rating?? 0,
        review: reviewToEdit?.review?? ""
    }

    const {
        register,
        handleSubmit,
        reset,
        control,
        formState: { errors},
    } = useForm<ReviewFormData>({resolver: zodResolver(ReviewSchema),
        mode:"onChange",
        defaultValues: defaultReviewValue
    });

    useEffect(() => {
        reset(defaultReviewValue);
    }, [reviewToEdit]);

    const onSubmit = (data: ReviewFormData) => {
        console.log("Review data", data);
        let review: Review = {
            ...data,
            movie:movieId,
        }
        if(!review._id)
        {
            //Save
            delete review._id;
            console.log('Save Review ',review);
            saveReview(review);
            handleClose();
        }
        else
        {
            // update
            console.log('Update Review ',review);
            updateReview(review);
            handleClose();
        }

    }
    const onError = (errors: any) => console.log('Validation Failed ', errors);

    const handleCancel = () => {
        reset();
        handleClose();
    }

    return (
        <React.Fragment>
            <Dialog open={open} onClose={handleClose} fullWidth={true}>
                <DialogTitle>
                    {reviewToEdit ? 'Edit Review' : 'New Review'}
                </DialogTitle>
                <DialogContent>

                    <form onSubmit={handleSubmit(onSubmit,onError)}>
                        <Box>
                            <div>
                                <input
                                    type={"hidden"}
                                    {...register("_id")}
                                />
                            </div>

                            <div>
                                <TextField
                                    label="Review"
                                    fullWidth
                                    margin="normal"
                                    {...register("review")}
                                    error={!!errors.review}
                                    helperText={errors.review?.message}
                                />
                            </div>
                            <div>
                                <Controller
                                    name="rating"
                                    control={control}
                                    rules={{
                                        required: 'Please select a rating',
                                        min: { value: 1, message: 'Rating must be at least 1 star' },
                                    }}
                                    render={({ field: { onChange, value, ...field } }) => (
                                        <Rating
                                            {...field}
                                            value={Number(value)} // Ensures MUI always receives a number
                                            onChange={(_, newValue) => {
                                                onChange(newValue); // Passes the numeric value directly to RHF
                                            }}
                                        />
                                    )}
                                />
                                {errors.rating && (
                                    <FormHelperText error>{errors.rating.message}</FormHelperText>
                                )}
                            </div>

                            <DialogActions>
                                <Button onClick={handleCancel}>Cancel</Button>
                                <Button type="submit" variant="contained" color="primary">
                                    {reviewToEdit ? 'Update' : 'Send'}
                                </Button>
                            </DialogActions>
                        </Box>
                    </form>
                </DialogContent>
            </Dialog>
        </React.Fragment>
    )
}