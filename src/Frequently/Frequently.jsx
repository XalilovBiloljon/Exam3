import { Box, Button, Typography } from '@mui/material';
import { ChevronDown } from 'lucide-react';
import React from 'react'
import { useTranslation } from 'react-i18next';

export default function Frequently() {
     const { t, i18n } = useTranslation();
  return (
<>
<Box sx={{display:"flex", flexDirection:{lg:"row",xs:"column", marginTop:"50px"}, flexWrap:"wrap", gap:"20px"}}>

<Box sx={{width:{lg:"629px",xs:"100%"},borderRadius:"10px", padding:{lg:"40px",xs:"30px"}, border:"1px solid #262626" }}>
    <Typography sx={{fontSize:{lg:"18px",xs:"18px"}, color:"#FFFFFF", fontWeight:"500", lineHeight:"150%", height:{lg:"50px",xs:"80px"}, borderBottom:"1px solid #262626"}} variant='h1'>{t("text69")}</Typography>
    <Typography sx={{fontSize:{lg:"18px",xs:"16px"}, color:"#B3B3B3", fontWeight:"300", lineHeight:"150%", marginTop:"24px", }} variant='h1'>{t("text70")}</Typography>

</Box>

<Box sx={{width:{lg:"629px",xs:"100%"},borderRadius:"10px", padding:{lg:"40px",xs:"30px"}, border:"1px solid #262626" }}>
    <Typography sx={{fontSize:{lg:"18px",xs:"18px"}, color:"#FFFFFF", fontWeight:"500", lineHeight:"150%", height:{lg:"50px",xs:"80px"}, borderBottom:"1px solid #262626"}} variant='h1'>{t("text71")}</Typography>
    <Typography sx={{fontSize:{lg:"18px",xs:"16px"}, color:"#B3B3B3", fontWeight:"300", lineHeight:"150%", marginTop:"24px", }} variant='h1'>{t("text72")}</Typography>

</Box>

<Box sx={{width:{lg:"629px",xs:"100%"},borderRadius:"10px", padding:{lg:"40px",xs:"30px"}, border:"1px solid #262626" }}>
    <Typography sx={{fontSize:{lg:"18px",xs:"18px"}, color:"#FFFFFF", fontWeight:"500", lineHeight:"150%", height:{lg:"50px",xs:"80px"}, borderBottom:"1px solid #262626"}} variant='h1'>{t("text71")}</Typography>
    <Typography sx={{fontSize:{lg:"18px",xs:"16px"}, color:"#B3B3B3", fontWeight:"300", lineHeight:"150%", marginTop:"24px", }} variant='h1'>{t("text72")}</Typography>

</Box>

<Box sx={{width:{lg:"629px",xs:"100%"},borderRadius:"10px", padding:{lg:"40px",xs:"30px"}, border:"1px solid #262626" }}>
    <Typography sx={{fontSize:{lg:"18px",xs:"18px"}, color:"#FFFFFF", fontWeight:"500", lineHeight:"150%", height:{lg:"50px",xs:"80px"}, borderBottom:"1px solid #262626"}} variant='h1'>{t("text73")}</Typography>
    <Typography sx={{fontSize:{lg:"18px",xs:"16px"}, color:"#B3B3B3", fontWeight:"300", lineHeight:"150%", marginTop:"24px", }} variant='h1'>{t("text74")}</Typography>

</Box>
</Box>
<Button sx={{width:"170px", height:"49px", border:"1px solid #262626", backgroundColor:"#1C1C1C", display:"flex", alignItems:"center", gap:"10px", margin:"auto", marginTop:"40px", color:"#FFFFFF", borderRadius:"100px" }}>
{t("text75")}
<ChevronDown/>
</Button>
</>
  )
}
