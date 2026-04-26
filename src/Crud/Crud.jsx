import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { adres, IMAGE_URL } from '../config';
import { Avatar, Button, Card, CardActionArea, CardContent, CardMedia, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, Typography } from '@mui/material';
import AddModal from '../AddModal/AddModal';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import Editmodal from '../EditModal/EditModal';
export default function Crud() {

  let [user,setuser] = useState([])
  let [serch,setsearch] = useState("")
  let [open,setopen] = useState(false)
    let [name,setname] = useState("")
    let [desc,setdesc] = useState("")
    let [file,setfile] = useState(null)

    let [openEdit,setopenEdit] = useState(false)
    let [nameEdit,setnameEdit] = useState("")
    let [descEdit,setdescEdit] = useState("")
    let [fileEdit,setfileEdit] = useState(null)
    let [idx,setIdx]= useState(null)

    const [openInfo, setOpenInfo] = useState(false);
    const [userinfo, setUsersinfo] = useState({});
    async function get() 
    {
       try {
        let {data} = await axios.get(`${adres}?query=${serch}`)
        setuser(data.data)
        
        
       } catch (error) {
        console.error(error);
        
       } 
    }

    useEffect(()=>
    {
        get()
    },[serch])

    
    let handleClick =(user) =>
    {
        setopenEdit(true)
        setnameEdit(user.name)
        setdescEdit(user.description)
        setfileEdit(user.img)
        setIdx(user.id)
    }

    async function addUser() 
    {
       let formData = new FormData();
       formData.append("Name",name)
       formData.append("Description",desc)
       formData.append("Images",file)
       try {
        await axios.post(adres,formData)
        get()
        setopen(false)
       } catch (error) {
        console.error(error);
        
       }
    }

    async function EditUser() 
    {
          try {
            await axios.put(adres,{
              name:nameEdit,
              description:descEdit,
              id:idx
            })
            get()
            setopenEdit(false)
          } catch (error) {
            console.error(error);
            
          }
    }


     function handleInfo(user) {
    setOpenInfo(true);
    setUsersinfo(user);
  }
    

    async function deleteuser(id) 
    {
        try {
            await axios.delete(`${adres}?id=${id}`)
            get()
        } catch (error) {
            console.error(error);
            
        }        
    }

  return (
   <>
<AddModal
open={open}
setopen = {setopen}
name = {name}
setname = {setname}
desc = {desc}
setdesc = {setdesc}
file={file}
setFile={setfile}
addUser={addUser}
/>

<Editmodal
open={openEdit}
setopen = {setopenEdit}
name = {nameEdit}
setname = {setnameEdit}
desc = {descEdit}
setdesc = {setdescEdit}
file={fileEdit}
setFile={setfileEdit}
EditUser={EditUser}
/>
     


  <div className='flex lg:flex-row flex-col justify-between mt-10 items-center '>
      <Button onClick={()=> setopen(true)} sx={{height:"50px", backgroundColor:"#CAFF33", borderRadius:"12px", width:{lg:"172px" , xs:"365px"}, marginTop:"20px", color:"black", fontSize:"14px", fontWeight:"500" , }} variant="contained">Add</Button>
<input value={serch} onChange={(e)=>setsearch(e.target.value)} className='lg:w-75 w-91.25 bg-[#0F0F0F] mt-3 lg:rounded-[10px] rounded-lg  lg:p-3 p-2 text-[16px] text-[#676665] lg:text-[18px] border border-[#CAFF33] ' type="text" placeholder='Search..' />
   </div>


<div className='flex items-center flex-wrap   gap-5 mt-10'>
<div className='flex items-center gap-5 mt-10 w-full'>
  <Swiper
    spaceBetween={20} 
    slidesPerView={1} 
    autoplay={{
      delay: 5000,
      disableOnInteraction: false,
    }}
    pagination={{
      clickable: true,
    }}
    navigation={true}
    breakpoints={{
      640: { slidesPerView: 2 },  
      1024: { slidesPerView: 3 }, 
      1440: { slidesPerView: 4 }, 
    }}
    modules={[Pagination, Autoplay, Navigation]}
    className="mainSwiper"
    style={{ paddingBottom: '60px', width: '100%' }}
  >
    {user.map((u) => (
      <SwiperSlide key={u.id}>

        <Card sx={{ 
          maxWidth: "320px", 
          margin: "auto",
          height: "420px", 
          backgroundColor: "#1A1A1A", 
          border: '1px solid #262626',
          borderRadius: '16px',
          display: 'flex',
          flexDirection: 'column'
        }}>
          
      
          <div style={{ height: "180px", width: "100%" }}>
            <Swiper
             spaceBetween={0}
    pagination={{ clickable: true }}
    
    autoplay={{
      delay: 3000, 
      disableOnInteraction: false,
    }}
              modules={[Pagination ,Autoplay]}
              style={{ height: "100%", width: "100%" }}
            >
              {u.images?.map((img, index) => (
                <SwiperSlide key={index}>
                  <CardMedia
                    component="img"
                    sx={{ height: "180px", width: "100%", objectFit: "cover" }}
                    image={`${IMAGE_URL}${img.imageName}`}
                    alt={`${u.name}-${index}`}
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          <CardActionArea onClick={() => handleInfo(u)}>
            <CardContent>
              <Typography sx={{ color: "#F3DFD8", fontSize: '20px', fontWeight: '500' }} gutterBottom variant="h5">
                {u.name}
              </Typography>
              <Typography variant="body2" sx={{ color: '#B3B3B3', height: "45px", overflow: "hidden" }}>
                {u.description}
              </Typography>
              <Typography sx={{ 
                color: u.isCompleted ? "#CAFF33" : "#FF4D4D", 
                mt: 1.5, 
                fontSize: '13px'
              }}>
                {u.isCompleted ? "● Complete" : "● Not complete"}
              </Typography>
            </CardContent>
          </CardActionArea>

          <div className='flex items-center justify-between px-3 gap-2 mb-4 mt-auto'>
            <Button 
              onClick={() => deleteuser(u.id)} 
              sx={{ color: "white", backgroundColor: "#FF4D4D", flex: 1, fontSize: '11px', textTransform: 'none' }} 
              variant="contained"
            >
              Delete
            </Button>
            <Button 
              onClick={() => handleClick(u)}
              sx={{ color: "black", backgroundColor: "#CAFF33", flex: 1, fontSize: '11px', textTransform: 'none' }} 
              variant="contained"
            >
              Edit
            </Button>
            <Button 
              onClick={() => handleInfo(u)}
              sx={{ color: "white", backgroundColor: "#262626", flex: 1, fontSize: '11px', textTransform: 'none', border: '1px solid #333' }} 
              variant="contained"
            >
              Info
            </Button>
          </div>
        </Card>
      </SwiperSlide>
    ))}
  </Swiper>


  <style>{`
    .mainSwiper .swiper-button-next, .mainSwiper .swiper-button-prev {
      color: #CAFF33 !important;
      background: rgba(26, 26, 26, 0.8);
      width: 40px;
      height: 40px;
      border-radius: 50%;
      border: 1px solid #262626;
    }
    .mainSwiper .swiper-button-next:after, .mainSwiper .swiper-button-prev:after {
      font-size: 18px;
      font-weight: bold;
    }
    .mainSwiper .swiper-pagination-bullet-active {
      background: #CAFF33 !important;
    }
  `}</style>
</div>
</div>

 <Dialog
        open={openInfo}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        role="alertdialog"
      >
        <DialogTitle id="alert-dialog-title">
          {"Info"}
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
       <div className='w-100 flex items-center justify-between'>
       <Avatar
            alt="Remy Sharp"
            sx={{ width: 200, height: 200 }}
             src={userinfo.image}
          />
          <div>
            <h1 className='text-[22px]'>{userinfo.name}</h1>
            <h1 className='text-[22px] mt-3'>{userinfo.description}</h1>
            <h1 className='text-[22px] mt-3'>{userinfo.isCompleted ? "Complete" : "Not complete"}</h1>
          </div>
       </div>
          </DialogContentText>
        </DialogContent>
        <DialogActions>
         <Button onClick={()=> setOpenInfo(false)} autoFocus>
              Disagree
            </Button>
      
        </DialogActions>
      </Dialog>

   </>
  )
}
