import * as React from 'react';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import { TextField } from '@mui/material';
import { CloudUploadIcon } from 'lucide-react';
import { styled } from "@mui/material/styles";

export default function Editmodal(props) {
let {open,
setopen,
name,
setname,
desc,
setdesc,
file,
setFile,
EditUser,} = props

const VisuallyHiddenInput = styled("input")({
  clip: "rect(0 0 0 0)",
  clipPath: "inset(50%)",
  height: 1,
  overflow: "hidden",
  position: "absolute",
  bottom: 0,
  left: 0,
  whiteSpace: "nowrap",
  width: 1,
});

  return (
      <Dialog
        open={open}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        role="alertdialog"
       
      >
        <DialogTitle id="alert-dialog-title">
          {"Add Modal"}
        </DialogTitle>
        <DialogContent sx={{display:"flex", flexDirection:"column", width:{lg:"400px",xs:"300px"}, rowGap:"10px", marginTop:"10px"}}>
    <TextField value={name} onChange={(e)=>setname(e.target.value)} label="Name" variant='outlined' />
    <TextField value={desc} onChange={(e)=>setdesc(e.target.value)} label="Description" variant='outlined' />
     <Button
      component="label"
      role={undefined}
      variant="contained"
      tabIndex={-1}
      startIcon={<CloudUploadIcon/>}>
      Upload files
      <VisuallyHiddenInput type="file" onChange={(e) => setFile(e.target.files[0])}  multiple />
    </Button>

        </DialogContent>
        <DialogActions>
          <Button onClick={()=>setopen(false)} autoFocus>
            Disagree
          </Button>
          <Button onClick={EditUser}>Save</Button>
        </DialogActions>
      </Dialog>

  );
}
