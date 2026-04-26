import { Box, Button, Typography } from '@mui/material';
import React from 'react';
import { useTranslation } from 'react-i18next';
import img1 from "../assets/Icon Container (18).png"
import img2 from "../assets/Icon Container (19).png"
import img3 from "../assets/Icon Container (20).png"
import img4 from "../assets/Icon Container (21).png"
import img5 from "../assets/Icon Container (17).png"
import img6 from "../assets/Icon Container (22).png"
import img7 from "../assets/Icon Container (23).png"
import img8 from "../assets/Icon Container (24).png"

export default function UseComa() {
    const { t, i18n } = useTranslation();
  return (
   <>
   <Box sx={{display:"flex", flexDirection:{lg:"row",xs:"column"}, justifyContent:"space-between", rowGap:"40px", marginTop:'50px'} }>
<Box sx={{width:{lg:"610px",xs:"100%"},
  height: {lg:"414px",xs:"358px"},
  borderRadius: '20px',
  backgroundColor: '#1A1A1A', 
  backgroundImage: 'radial-gradient(circle at 10% 0%, rgba(202, 255, 51, 0.1) 0%, rgba(26, 26, 26, 0) 70%)',
  border: '1px solid #262626',
overflow: 'hidden', borderRadius:"20px", padding:{lg:"40px",xs:"20px"}, backgroundColor:"#1C1C1C", display:"flex", alignItems:"center", flexWrap:"wrap", justifyContent:"center", gap:"10px" }}>
<Box sx={{width:{lg:"250px",xs:"154px"}, height:{lg:"174px",xs:"160px"}, border:"1px solid #262626", borderRadius:"12px", backgroundColor:"#1A1A1A"}}>
<img className='block m-auto mt-5' src={img1} alt="" />
    <Typography sx={{fontSize:{lg:"16px",xs:"14px"}, textAlign:'center', color:"#FFFFFF", width:{lg:"165px",xs:"126px"},  margin:"auto", marginTop:"10px", fontWeight:"400", lineHeight:"150%",}} variant='h1'>{t("text34")}</Typography>

</Box>
<Box sx={{width:{lg:"250px",xs:"154px"}, height:{lg:"174px",xs:"160px"}, border:"1px solid #262626", borderRadius:"12px", backgroundColor:"#1A1A1A"}}>
<img className='block m-auto mt-5' src={img3} alt="" />
    <Typography sx={{fontSize:{lg:"16px",xs:"14px"}, textAlign:'center', color:"#FFFFFF", width:{lg:"165px",xs:"126px"},  margin:"auto", marginTop:"10px", fontWeight:"400", lineHeight:"150%",}} variant='h1'>{t("text35")}</Typography>

</Box>
<Box sx={{width:{lg:"250px",xs:"154px"}, height:{lg:"174px",xs:"160px"}, border:"1px solid #262626", borderRadius:"12px", backgroundColor:"#1A1A1A"}}>
<img className='block m-auto mt-5' src={img2} alt="" />
    <Typography sx={{fontSize:{lg:"16px",xs:"14px"}, textAlign:'center', color:"#FFFFFF", width:{lg:"165px",xs:"126px"},  margin:"auto", marginTop:"10px", fontWeight:"400", lineHeight:"150%",}} variant='h1'>{t("text36")}</Typography>

</Box>
<Box sx={{width:{lg:"250px",xs:"154px"}, height:{lg:"174px",xs:"160px"}, border:"1px solid #262626", borderRadius:"12px", backgroundColor:"#1A1A1A"}}>
<img className='block m-auto mt-5' src={img4} alt="" />
    <Typography sx={{fontSize:{lg:"16px",xs:"14px"}, textAlign:'center', color:"#FFFFFF", width:{lg:"165px",xs:"126px"},  margin:"auto", marginTop:"10px", fontWeight:"400", lineHeight:"150%",}} variant='h1'>{t("text37")}</Typography>

</Box>
</Box>

<Box sx={{width:{lg:"610px",xs:"100%"}}}>
    <Typography sx={{fontSize:{lg:"26px",xs:"25px"}, textAlign:{lg:"start",xs:"center"}, color:"#FFFFFF",  fontWeight:"500", lineHeight:"150%",}} variant='h1'>{t("text38")}</Typography>
    <Typography sx={{fontSize:{lg:"18px",xs:"16px"}, textAlign:{lg:"start",xs:"center"}, color:"#B3B3B3", marginTop:'20px',  fontWeight:"300", lineHeight:"150%",}} variant='h1'>{t("text39")}</Typography>

<Box sx={{display:"flex", flexDirection:{lg:"row",xs:"column"}, justifyContent:"space-between", rowGap:"30px", marginTop:"50px"}}>
<Box sx={{width:{lg:"136px",xs:"100%"}}}>
    <Typography sx={{fontSize:{lg:"40px",xs:"40px"}, textAlign:{lg:"start",xs:"center"}, color:"#CAFF33",  fontWeight:"500", lineHeight:"150%",}} variant='h1'>78%</Typography>
    <Typography sx={{fontSize:{lg:"15px",xs:"14px"}, textAlign:{lg:"start",xs:"center"}, color:"#B3B3B3",  fontWeight:"300", lineHeight:"150%",}} variant='h1'>{t("text40")}</Typography>

</Box>

<Box sx={{width:{lg:"136px",xs:"100%"}, borderLeft:{lg:"1px dashed #262626" , xs:"none"},borderRight:{lg:"1px dashed #262626" , xs:"none"}, borderTop:{lg:"none" , xs:"1px dashed #262626"},borderBottom:{lg:"none" , xs:"1px dashed #262626"}}}>
    <Typography sx={{fontSize:{lg:"40px",xs:"40px"}, textAlign:{lg:"start",xs:"center"}, color:"#CAFF33",  fontWeight:"500", lineHeight:"150%",}} variant='h1'>63%</Typography>
    <Typography sx={{fontSize:{lg:"15px",xs:"14px"}, textAlign:{lg:"start",xs:"center"}, color:"#B3B3B3",  fontWeight:"300", lineHeight:"150%",}} variant='h1'>{t("text41")}</Typography>

</Box>

<Box sx={{width:{lg:"136px",xs:"100%"}}}>
    <Typography sx={{fontSize:{lg:"40px",xs:"40px"}, textAlign:{lg:"start",xs:"center"}, color:"#CAFF33",  fontWeight:"500", lineHeight:"150%",}} variant='h1'>91%</Typography>
    <Typography sx={{fontSize:{lg:"15px",xs:"14px"}, textAlign:{lg:"start",xs:"center"}, color:"#B3B3B3",  fontWeight:"300", lineHeight:"150%",}} variant='h1'>{t("text42")}</Typography>

</Box>

</Box>
 
 <Button sx={{width:"119px", height:"49px", borderRadius:"82px", border:"1px solid #262626", backgroundColor:"#1C1C1C", display:{lg:"inline",xs:"block"}, margin:"auto", marginTop:"40px", fontSize:'12px', color:"#FFFFFF", fontWeight:"400"}}>
{t("text43")}
 </Button>

</Box>

   </Box>

   <Box sx={{display:"flex", flexDirection:{lg:"row-reverse",xs:"column"}, justifyContent:"space-between", rowGap:"40px", marginTop:'50px'} }>
<Box sx={{width:{lg:"610px",xs:"100%"},
  height: {lg:"414px",xs:"358px"},
  borderRadius: '20px',
  backgroundColor: '#1A1A1A', 
  backgroundImage: 'radial-gradient(circle at 100% 0%, rgba(202, 255, 51, 0.1) 0%, rgba(26, 26, 26, 0) 70%)',
  border: '1px solid #262626',
overflow: 'hidden', borderRadius:"20px", padding:{lg:"40px",xs:"20px"}, backgroundColor:"#1C1C1C", display:"flex", alignItems:"center", flexWrap:"wrap", justifyContent:"center", gap:"10px" }}>
<Box sx={{width:{lg:"250px",xs:"154px"}, height:{lg:"174px",xs:"160px"}, border:"1px solid #262626", borderRadius:"12px", backgroundColor:"#1A1A1A"}}>
<img className='block m-auto mt-5' src={img5} alt="" />
    <Typography sx={{fontSize:{lg:"16px",xs:"14px"}, textAlign:'center', color:"#FFFFFF", width:{lg:"165px",xs:"126px"},  margin:"auto", marginTop:"10px", fontWeight:"400", lineHeight:"150%",}} variant='h1'>{t("text44")}</Typography>

</Box>
<Box sx={{width:{lg:"250px",xs:"154px"}, height:{lg:"174px",xs:"160px"}, border:"1px solid #262626", borderRadius:"12px", backgroundColor:"#1A1A1A"}}>
<img className='block m-auto mt-5' src={img6} alt="" />
    <Typography sx={{fontSize:{lg:"16px",xs:"14px"}, textAlign:'center', color:"#FFFFFF", width:{lg:"170px",xs:"126px"},  margin:"auto", marginTop:"10px", fontWeight:"400", lineHeight:"150%",}} variant='h1'>{t("text45")}</Typography>

</Box>
<Box sx={{width:{lg:"250px",xs:"154px"}, height:{lg:"174px",xs:"160px"}, border:"1px solid #262626", borderRadius:"12px", backgroundColor:"#1A1A1A"}}>
<img className='block m-auto mt-5' src={img7} alt="" />
    <Typography sx={{fontSize:{lg:"16px",xs:"14px"}, textAlign:'center', color:"#FFFFFF", width:{lg:"165px",xs:"126px"},  margin:"auto", marginTop:"10px", fontWeight:"400", lineHeight:"150%",}} variant='h1'>{t("text46")}</Typography>

</Box>
<Box sx={{width:{lg:"250px",xs:"154px"}, height:{lg:"174px",xs:"160px"}, border:"1px solid #262626", borderRadius:"12px", backgroundColor:"#1A1A1A"}}>
<img className='block m-auto mt-5' src={img8} alt="" />
    <Typography sx={{fontSize:{lg:"16px",xs:"14px"}, textAlign:'center', color:"#FFFFFF", width:{lg:"165px",xs:"126px"},  margin:"auto", marginTop:"10px", fontWeight:"400", lineHeight:"150%",}} variant='h1'>{t("text47")}</Typography>

</Box>
</Box>

<Box sx={{width:{lg:"610px",xs:"100%"}}}>
    <Typography sx={{fontSize:{lg:"26px",xs:"25px"}, textAlign:{lg:"start",xs:"center"}, color:"#FFFFFF",  fontWeight:"500", lineHeight:"150%",}} variant='h1'>{t("text48")}</Typography>
    <Typography sx={{fontSize:{lg:"18px",xs:"16px"}, textAlign:{lg:"start",xs:"center"}, color:"#B3B3B3", marginTop:'20px',  fontWeight:"300", lineHeight:"150%",}} variant='h1'>{t("text49")}</Typography>

<Box sx={{display:"flex", flexDirection:{lg:"row",xs:"column"}, justifyContent:"space-between", rowGap:"30px", marginTop:"50px"}}>
<Box sx={{width:{lg:"136px",xs:"100%"}}}>
    <Typography sx={{fontSize:{lg:"40px",xs:"40px"}, textAlign:{lg:"start",xs:"center"}, color:"#CAFF33",  fontWeight:"500", lineHeight:"150%",}} variant='h1'>65%</Typography>
    <Typography sx={{fontSize:{lg:"15px",xs:"14px"}, textAlign:{lg:"start",xs:"center"}, color:"#B3B3B3",  fontWeight:"300", lineHeight:"150%",}} variant='h1'>{t("text50")}</Typography>

</Box>

<Box sx={{width:{lg:"136px",xs:"100%"}, borderLeft:{lg:"1px dashed #262626" , xs:"none"},borderRight:{lg:"1px dashed #262626" , xs:"none"}, borderTop:{lg:"none" , xs:"1px dashed #262626"},borderBottom:{lg:"none" , xs:"1px dashed #262626"}}}>
    <Typography sx={{fontSize:{lg:"40px",xs:"40px"}, textAlign:{lg:"start",xs:"center"}, color:"#CAFF33",  fontWeight:"500", lineHeight:"150%",}} variant='h1'>70%</Typography>
    <Typography sx={{fontSize:{lg:"15px",xs:"14px"}, textAlign:{lg:"start",xs:"center"}, color:"#B3B3B3",  fontWeight:"300", lineHeight:"150%",}} variant='h1'>{t("text51")}</Typography>

</Box>

<Box sx={{width:{lg:"136px",xs:"100%"}}}>
    <Typography sx={{fontSize:{lg:"40px",xs:"40px"}, textAlign:{lg:"start",xs:"center"}, color:"#CAFF33",  fontWeight:"500", lineHeight:"150%",}} variant='h1'>45%</Typography>
    <Typography sx={{fontSize:{lg:"15px",xs:"14px"}, textAlign:{lg:"start",xs:"center"}, color:"#B3B3B3",  fontWeight:"300", lineHeight:"150%",}} variant='h1'>{t("text52")}</Typography>

</Box>

</Box>
 
 <Button sx={{width:"119px", height:"49px", borderRadius:"82px", border:"1px solid #262626", backgroundColor:"#1C1C1C", display:{lg:"inline",xs:"block"}, margin:"auto", marginTop:"40px", fontSize:'12px', color:"#FFFFFF", fontWeight:"400"}}>
{t("text43")}
 </Button>

</Box>

   </Box>
   </>
  )
}
