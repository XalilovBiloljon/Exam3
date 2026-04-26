import { Box, Typography } from '@mui/material';
import React from 'react'
import { useTranslation } from 'react-i18next';
import logo from "../assets/Logo (17).png";
import { Mail, Phone } from 'lucide-react';
import icon from "../assets/Buttons Container.png";


export default function Footer() {
    const { t, i18n } = useTranslation();
  return (
  <>
  <Box sx={{backgroundColor:"#1C1C1C", padding:{lg:"60px",xs:"30px"}, marginTop:{lg:"150px",xs:"100px"}}}>
<img className='block m-auto' src={logo} alt="" />
<Box sx={{ display:"flex", gap: "25px", alignItems: "center", margin:"auto", marginTop:"25px", width:{lg:"315px",xs:"315px"}}}>
      <Typography sx={{ fontSize: "14px", color: "#FFFFFF", fontWeight: "400", cursor: "pointer", '&:hover': { color: '#CAFF33' } }}>
              {t('home')}
            </Typography>
      <Typography sx={{ fontSize: "14px", color: "#FFFFFF", fontWeight: "400", cursor: "pointer", '&:hover': { color: '#CAFF33' } }}>
              {t('careers')}
            </Typography>
      <Typography sx={{ fontSize: "14px", color: "#FFFFFF", fontWeight: "400", cursor: "pointer", '&:hover': { color: '#CAFF33' } }}>
              {t('About')}
            </Typography>
      <Typography sx={{ fontSize: "14px", color: "#FFFFFF", fontWeight: "400", cursor: "pointer", '&:hover': { color: '#CAFF33' } }}>
              {t('Security')}
            </Typography>
        </Box>

<Box sx={{marginTop:'30px', height:"100px" , borderTop:"1px solid #262626" ,borderBottom:"1px solid #262626", display:"flex", alignItems:"center", flexWrap:'wrap', justifyContent:{lg:"center"}, gap:"15px"}}>
<Box sx={{display:"flex", alignItems:"center",gap:"7px"}}>
<Mail size={"20px"} color='#CAFF33'/>
   <Typography sx={{ fontSize: {lg:"16px",xs:"14px"}, color: "#FFFFFF", fontWeight: "400", cursor: "pointer", '&:hover': { color: '#CAFF33' } }}>
              hello@skillbirdge.com
            </Typography>
</Box>
<Box sx={{display:"flex", alignItems:"center",gap:"7px"}}>
<Phone size={"20px"} color='#CAFF33'/>
   <Typography sx={{ fontSize: {lg:"16px",xs:"14px"}, color: "#FFFFFF", fontWeight: "400", cursor: "pointer", '&:hover': { color: '#CAFF33' } }}>
              +91 91813 23 09
            </Typography>
</Box>
<Box sx={{display:"flex", alignItems:"center",gap:"7px", margin:{lg:"0px",xs:"auto"}}}>
<Phone size={"20px"} color='#CAFF33'/>
   <Typography sx={{ fontSize: {lg:"16px",xs:"14px"}, color: "#FFFFFF", fontWeight: "400", cursor: "pointer", '&:hover': { color: '#CAFF33' } }}>
              {t("text84")}
            </Typography>
</Box>

</Box>

<Box sx={{border:"1px solid #262626", height:{lg:"84px",xs:"142px"},borderRadius:{lg:"100px",xs:"12px"},backgroundColor:"#1A1A1A", marginTop:"50px", padding:{lg:"30px",xs:"30px"}, display:"flex", alignItems:"center", justifyContent:{lg:"space-between",xs:"center"}, flexDirection:{lg:"row",xs:"column"}, rowGap:"15px" }}>
<img className='relative lg:top-0 -top-9' src={icon} alt="" />
 <Typography sx={{ fontSize: {lg:"14px",xs:"14px"}, color: "#B3B3B3", fontWeight: "400", cursor: "pointer", '&:hover': { color: '#CAFF33' } }}>
              {t("text85")}
            </Typography>
 <Typography sx={{ fontSize: {lg:"14px",xs:"14px"}, color: "#B3B3B3", fontWeight: "400", cursor: "pointer", '&:hover': { color: '#CAFF33' } }}>
              {t("text86")}
            </Typography>
</Box>

  </Box>
  </>
  )
}
