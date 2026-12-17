// Custom hook for mostly use
import {useState} from "react";

function  useConfirmDialog (){
    const [open, setOpen] = useState(false);

    const handleClose = () => {
        setOpen(false);
    };

    return {open, setOpen, handleClose};

}
export default useConfirmDialog;