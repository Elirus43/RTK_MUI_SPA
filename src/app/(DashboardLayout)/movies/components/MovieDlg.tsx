//We will use Movie Dialog box for New movie entry and editing existing movies

import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogActions from "@mui/material/DialogActions";
import Button from "@mui/material/Button";
import * as React from "react";
import {TextField} from "@mui/material";
import {MovieFormData, MovieSchema} from "@/lib/schema/movieSchema";
import {zodResolver} from "@hookform/resolvers/zod";
import {useForm} from "react-hook-form";


interface MovieDlgProps {
    open: boolean,
    handleClose: () => void,
}

export default function MovieDlg({open, handleClose} : MovieDlgProps)
{
    // const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    //     event.preventDefault();
    //     const formData = new FormData(event.currentTarget);
    //     const formJson = Object.fromEntries((formData as any).entries());
    //     const email = formJson.email;
    //     console.log(email);
    //     handleClose();
    // };

    const {
        register,
        handleSubmit,
        control,
        formState: { errors},
    } = useForm<MovieFormData>({resolver: zodResolver(MovieSchema)});
    const onSubmit = handleSubmit((data: MovieFormData) => console.log("Login Data ", data));

    return (
        <React.Fragment>
            <Dialog open={open} onClose={handleClose}>
                <DialogTitle>Subscribe</DialogTitle>
                <DialogContent>
                    <DialogContentText>
                        New Movie
                    </DialogContentText>
                    <form onSubmit={onSubmit}>
                        <div>
                            <TextField
                                label="_id"
                                type={"hidden"}
                                fullWidth
                                margin="normal"
                                {...register("_id")}
                            />
                            <TextField
                                label="Username"
                                fullWidth
                                margin="normal"
                                {...register("username")}
                                error={!!errors.username}
                                helperText={errors.username?.message}
                            />
                            <p>{errors.username?.message}</p>
                        </div>

                        <div>
                            <TextField
                                label="Password"
                                fullWidth
                                margin="normal"
                                type="password"
                                {...register("password")}
                                error={!!errors.password}
                                helperText={errors.password?.message}
                            />
                            <p>{errors.password?.message}</p>
                        </div>

                        <div>
                            <Button type="submit" variant={'contained'}>Submit</Button>
                        </div>
                    </form>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleClose}>Cancel</Button>
                    <Button type="submit" form="subscription-form">
                        Subscribe
                    </Button>
                </DialogActions>
            </Dialog>
        </React.Fragment>)
}