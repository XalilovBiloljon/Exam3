import { Box, Button, Typography } from '@mui/material';
import { ArrowUpRight } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

export default function Featurs() {
     const { t, i18n } = useTranslation();
  return (
  <>
  <Box sx={{marginTop:"40px", display:"flex", flexDirection:{lg:"row",xs:"column"}, gap:"15px", rowGap:"20px", alignItems:{lg:"start",xs:"center"}}}>
<Box sx={{width: { lg: "245px", xs: "100%" }, height: { lg: "267px", xs: "auto" }, padding: { lg: "40px", xs: "20px" }, backgroundColor: "#1C1C1C", borderRadius: "10px",display: "flex",flexDirection: { lg: "column", xs: "row" }, gap: "20px",overflowX: { xs: "auto", lg: "visible" }, whiteSpace: "nowrap", "&::-webkit-scrollbar": { display: "none" }, msOverflowStyle: "none", scrollbarWidth: "none",}}>
    <Button sx={{minWidth: { lg: "165px", xs: "144px" }, height: "49px", border: "1px solid #262626", backgroundColor: "#1A1A1A", borderRadius: "100px", color: "#CAFF33",flexShrink: 0 }}>
        {t("text55")}
    </Button>

    <Button sx={{minWidth: { lg: "165px", xs: "144px" }, height: "49px", border: "1px solid #262626", backgroundColor: "#1A1A1A", borderRadius: "100px", color: "#FFFFFF", flexShrink: 0,":hover": { color: "#CAFF33" }}}>
        {t("text56")}
    </Button>

    <Button sx={{minWidth: { lg: "165px", xs: "144px" }, height: "49px", border: "1px solid #262626", backgroundColor: "#1A1A1A", borderRadius: "100px", color: "#FFFFFF", flexShrink: 0,":hover": { color: "#CAFF33" }}}>
        {t("text57")}
    </Button>
</Box>

<Box sx={{display:"flex", flexWrap:"wrap", alignItems:"center", gap:"10px"}}>

<Box sx={{width:{lg:"497.5px",xs:"100%"}, height:{lg:"227px"}, borderRadius:'10px', padding:{lg:"40px",xs:"30px"}, border:"1px solid #262626", backgroundColor:"#1C1C1C" }}>
<Box sx={{display:"flex", alignItems:"center", justifyContent:"space-between"}}>
  <Typography sx={{fontSize:{lg:"18px",xs:"18px"}, color:"#FFFFFF", fontWeight:"400", lineHeight:"150%"}} variant='h1'>{t("text58")}</Typography>
   <ArrowUpRight size={"28px"} color='#CAFF33'/>
</Box>
  <Typography sx={{fontSize:{lg:"17px",xs:"14px"}, color:"#B3B3B3", fontWeight:"300", lineHeight:"150%", marginTop:"20px"}} variant='h1'>{t("text59")}</Typography>

</Box>

<Box sx={{width:{lg:"497.5px",xs:"100%"}, height:{lg:"227px"}, borderRadius:'10px', padding:{lg:"40px",xs:"30px"}, border:"1px solid #262626", backgroundColor:"#1C1C1C" }}>
<Box sx={{display:"flex", alignItems:"center", justifyContent:"space-between"}}>
  <Typography sx={{fontSize:{lg:"18px",xs:"18px"}, color:"#FFFFFF", fontWeight:"400", lineHeight:"150%"}} variant='h1'>{t("text60")}</Typography>
   <ArrowUpRight size={"28px"} color='#CAFF33'/>
</Box>
  <Typography sx={{fontSize:{lg:"17px",xs:"14px"}, color:"#B3B3B3", fontWeight:"300", lineHeight:"150%", marginTop:"20px"}} variant='h1'>{t("text61")}</Typography>

</Box>

<Box sx={{width:{lg:"497.5px",xs:"100%"}, height:{lg:"227px"}, borderRadius:'10px', padding:{lg:"40px",xs:"30px"}, border:"1px solid #262626", backgroundColor:"#1C1C1C" }}>
<Box sx={{display:"flex", alignItems:"center", justifyContent:"space-between"}}>
  <Typography sx={{fontSize:{lg:"18px",xs:"18px"}, color:"#FFFFFF", fontWeight:"400", lineHeight:"150%"}} variant='h1'>{t("text62")}</Typography>
   <ArrowUpRight size={"28px"} color='#CAFF33'/>
</Box>
  <Typography sx={{fontSize:{lg:"17px",xs:"14px"}, color:"#B3B3B3", fontWeight:"300", lineHeight:"150%", marginTop:"20px"}} variant='h1'>{t("text63")}</Typography>

</Box>

<Box sx={{width:{lg:"497.5px",xs:"100%"}, height:{lg:"227px"}, borderRadius:'10px', padding:{lg:"40px",xs:"30px"}, border:"1px solid #262626", backgroundColor:"#1C1C1C" }}>
<Box sx={{display:"flex", alignItems:"center", justifyContent:"space-between"}}>
  <Typography sx={{fontSize:{lg:"18px",xs:"18px"}, color:"#FFFFFF", fontWeight:"400", lineHeight:"150%"}} variant='h1'>{t("text64")}</Typography>
   <ArrowUpRight size={"28px"} color='#CAFF33'/>
</Box>
  <Typography sx={{fontSize:{lg:"17px",xs:"14px"}, color:"#B3B3B3", fontWeight:"300", lineHeight:"150%", marginTop:"20px"}} variant='h1'>{t("text65")}</Typography>

</Box>

</Box>

  </Box>
  </>
  )
}
