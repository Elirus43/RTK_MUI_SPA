import {Review} from "@/lib/features/reviews/reviewApiSlice";
import {Controller, useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {ReviewFormData, ReviewSchema} from "@/lib/schema/reviewSchema";
import {MovieFormData} from "@/lib/schema/movieSchema";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import {Box, FormHelperText, Rating, TextField} from "@mui/material";
import Button from "@mui/material/Button";
import DialogActions from "@mui/material/DialogActions";
import * as React from "react";

interface ReviewDlgProps {
    open: boolean,
    handleClose: () => void,
    reviewToEdit?: Review;
}

export default function ReviewDlg({open, handleClose, reviewToEdit}: ReviewDlgProps)

{
    let defaultReviewValue = {
        _id: reviewToEdit?._id?? "",
        // movie: reviewToEdit?.movie?? "",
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

    const onSubmit = (data: ReviewFormData) => console.log("Review Data ", data);
    const onError = (errors: any) => console.log('Validation Failed ', errors);

    const handleCancel = () => {
        reset();
        handleClose();
    }

    return (
        <React.Fragment>
            <Dialog open={open} onClose={handleClose} fullWidth={true}>
                <DialogTitle>Give Review</DialogTitle>
                <DialogContent>

                    <form onSubmit={handleSubmit(onSubmit,onError)}>
                        <Box>
                            <div>
                                <input
                                    type={"hidden"}
                                    {...register("_id")}
                                />
                            </div>

                            {/*<div>*/}
                            {/*    <TextField*/}
                            {/*        label="Title"*/}
                            {/*        fullWidth*/}
                            {/*        margin="normal"*/}
                            {/*        {...register("movie")}*/}
                            {/*        error={!!errors.movie}*/}
                            {/*        helperText={errors.movie?.message}*/}
                            {/*    />*/}
                            {/*</div>*/}

                            <div>
                                <TextField
                                    label="Year"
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
                                    Send
                                </Button>
                            </DialogActions>
                        </Box>
                    </form>
                </DialogContent>
            </Dialog>
        </React.Fragment>
    )
}