import { Box, Typography } from '@mui/material'
import React from 'react'
import cartimg from "../assets/Icon Container (14).png"
import cartimg2 from "../assets/Icon Container (15).png"
import cartimg3 from "../assets/Icon Container (16).png"
import { useTranslation } from 'react-i18next';

export default function Card() {
     const { t, i18n } = useTranslation();
  return (
   <>
   <Box sx={{marginTop:{lg:"70px",xs:"40px"}, display:"flex", flexDirection:{lg:"row",xs:"column"}, justifyContent:"space-between", rowGap:"30px"}}>
<Box sx={{width:{lg:"373px",xs:"100%"}, height:{lg:"262px" ,xs:"218px"}, }}>
<img className='block m-auto mt-3' src={cartimg} alt="" />
    <Typography sx={{fontSize:{lg:"25px",xs:"20px"}, textAlign:'center', color:"#FFFFFF", marginTop:"20px", fontWeight:"400", lineHeight:"150%"}} variant='h1'>{t("text25")}</Typography>
    <Typography sx={{fontSize:{lg:"16px",xs:"14px"}, textAlign:'center', color:"#B3B3B3", marginTop:"10px", fontWeight:"300", lineHeight:"150%"}} variant='h1'>{t("text26")}</Typography>

</Box>
<Box sx={{width:{lg:"373px",xs:"100%"}, height:{lg:"262px" ,xs:"258px"},borderLeft:{lg:"1px solid #262626",xs:"none"},borderRight:{lg:"1px solid #262626",xs:"none"},borderBottom:{lg:"none",xs:"1px solid #262626"},borderTop:{lg:"none",xs:"1px solid #262626"}}}>
<img className='block m-auto mt-3' src={cartimg2} alt="" />
    <Typography sx={{fontSize:{lg:"25px",xs:"20px"}, textAlign:'center', color:"#FFFFFF", marginTop:"20px", fontWeight:"400", lineHeight:"150%"}} variant='h1'>{t("text27")}</Typography>
    <Typography sx={{fontSize:{lg:"16px",xs:"14px"}, textAlign:'center', color:"#B3B3B3", marginTop:"10px", fontWeight:"300", lineHeight:"150%"}} variant='h1'>{t("text28")}</Typography>

</Box>
<Box sx={{width:{lg:"373px",xs:"100%"}, height:{lg:"262px" ,xs:"218px"}, }}>
<img className='block m-auto mt-3' src={cartimg3} alt="" />
    <Typography sx={{fontSize:{lg:"25px",xs:"20px"}, textAlign:'center', color:"#FFFFFF", marginTop:"20px", fontWeight:"400", lineHeight:"150%"}} variant='h1'>{t("text29")}</Typography>
    <Typography sx={{fontSize:{lg:"16px",xs:"14px"}, textAlign:'center', color:"#B3B3B3", marginTop:"10px", fontWeight:"300", lineHeight:"150%"}} variant='h1'>{t("text30")}</Typography>

</Box>
   </Box>
   </>
  )
}
