import { Box, Button, Typography } from '@mui/material';
import { BadgeCheck, Plus } from 'lucide-react';
import React from 'react'
import { useTranslation } from 'react-i18next';
import img1 from "../assets/Abstract Design.png"
import img2 from "../assets/Sub Container (4).png"
import img3 from "../assets/Image (76).png"
import img4 from "../assets/Image (77).png"
import img5 from "../assets/Icon Container (13).png"
import img6 from "../assets/Icon (37).png"
import { createTheme } from '@mui/material/styles';
import Card from '../Card/Card';
import UseCase from '../usecase/UseCase';
import Featurs from '../Featurs/Featurs';
import Frequently from '../Frequently/Frequently';
import Testimonials from '../Testimonials/Testimonials';
import Crud from '../Crud/Crud';

const theme = createTheme({
  typography: {
    fontFamily: 'Lexend',
  },
});
export default function Content() {
     const { t, i18n } = useTranslation();
     
  return (
   <>
   
   <main className='lg:max-w-7xl w-[95%] m-auto mt-10 '>
<Box sx={{display:"flex", marginTop:{lg:"70px",xs:"20px"}, flexDirection:{lg:"row",xs:"column"}, alignItems:"center", gap:{lg:"90px",xs:"0px"}, rowGap:{lg:"0px",xs:"30px"}}}>
<Box sx={{width:{lg:"649px",xs:"100%"},}}>
<Box sx={{width:{lg:"278px",xs:"245px"}, height:{lg:"40px",xs:"40px"}, borderRadius:"61px", margin:{lg:"0px" ,xs:"auto"}, backgroundColor:"#262626", padding:"16px", display:"flex", alignItems:"center", gap:"10px" }}>
<BadgeCheck color='#CAFF33' size={"20px"}/>
<Typography sx={{fontSize:{lg:"14px",xs:"11px"}, color:"#FFFFFF", fontWeight:"300"}} variant='h3'>{t("text1")}</Typography>
</Box>
<Typography sx={{fontSize:{lg:"48px",xs:"38px"}, color:"#FFFFFF", fontWeight:"500", textAlign:{lg:"start",xs:"center"},   marginTop:"20px", lineHeight:"150%"}} variant='h1'>{t("text2")} <span className='text-[#CAFF33]'>{t("text3")}</span></Typography>
<Typography sx={{fontSize:{lg:"18px",xs:"16px"}, color:"#E4E4E7", textAlign:{lg:"start",xs:"center"}, fontWeight:"300", marginTop:"15px", lineHeight:"150%"}} variant='h1'>{t("text4")}</Typography>
<Button sx={{width:{lg:"144px",xs:"144px"}, height:{lg:"49px",xs:"49px"}, backgroundColor:"#CAFF33", display:{lg:"inline",xs:"block"},margin:"auto", borderRadius:"82px", fontSize:"14px", fontWeight:"400", color:"#1C1C1C", marginTop:"40px" }}>{t("text5")}</Button>
</Box>

<Box sx={{width:{lg:"410px",xs:"305px"},marginTop:{lg:"0px",xs:"20px"}, height:{lg:"501px",}, padding:{lg:"27px",xs:"20px"},background: `linear-gradient(0deg, #1A1A1A, #1A1A1A), linear-gradient(214.85deg, rgba(26, 26, 26, 0) 0%, #1A1A1A 39.72%)`, border:"1px solid #262626", borderRadius:"7px" }}>
<Typography sx={{fontSize:{lg:"14px",xs:"12px"}, color:"#E4E4E7", fontWeight:"300", marginTop:"15px", lineHeight:"150%"}} variant='h1'>{t("text6")}</Typography>
<Box sx={{height:{lg:"62px",xs:"45px"}, position:"relative", zIndex:"3", borderRadius:"7px", backgroundColor:"#1C1C1C", padding:{lg:"16",xs:"12px"}, marginTop:'10px', border:"1px solid #262626", display:"flex", alignItems:"end", justifyContent:"space-between"}}>
<Box sx={{display:"flex", alignItems:"center", gap:'10px' }}>
<img src={img2} alt="" />
<Box>
<Typography sx={{fontSize:{lg:"12px",xs:"10px"}, color:"#E4E4E7", fontWeight:"300",  lineHeight:"150%"}} variant='h1'>{t("text7")}</Typography>
<Typography sx={{fontSize:{lg:"13px",xs:"10px"}, color:"#E4E4E7", fontWeight:"400",  lineHeight:"150%"}} variant='h1'>{t("text8")}</Typography>
</Box>
</Box>
<Typography sx={{fontSize:{lg:"16px",xs:"14px"}, color:"#E4E4E7", fontWeight:"500", lineHeight:"150%"}} variant='h1'>{t("text9")}</Typography>

</Box>

<Box sx={{ width:{lg:"327px",xs:"243px"}, margin:"auto", position:"relative",  zIndex:"2", opacity:"0.6",height:{lg:"62px",xs:"45px"}, borderRadius:"7px", backgroundColor:"#1C1C1C", padding:{lg:"16",xs:"12px"}, marginTop:{lg:"-20px",xs:"-8px"}, border:"1px solid #262626", display:"flex", alignItems:"end", justifyContent:"space-between"}}>
<Box sx={{display:"flex", alignItems:"center", gap:'10px' }}>
<img src={img2} alt="" />
<Box>
<Typography sx={{fontSize:{lg:"12px",xs:"10px"}, color:"#E4E4E7", fontWeight:"300",  lineHeight:"150%"}} variant='h1'>{t("text7")}</Typography>
<Typography sx={{fontSize:{lg:"13px",xs:"10px"}, color:"#E4E4E7", fontWeight:"400",  lineHeight:"150%"}} variant='h1'>{t("text8")}</Typography>
</Box>
</Box>
<Typography sx={{fontSize:{lg:"16px",xs:"14px"}, color:"#E4E4E7", fontWeight:"500", lineHeight:"150%"}} variant='h1'>{t("text9")}</Typography>

</Box>

<Box sx={{ width:{lg:"300px",xs:"223px"}, margin:"auto", position:"relative",  zIndex:"1", opacity:"0.3",height:{lg:"62px",xs:"45px"}, borderRadius:"7px", backgroundColor:"#1C1C1C", padding:{lg:"16",xs:"12px"},  marginTop:{lg:"-18px",xs:"-8px"}, border:"1px solid #262626", display:"flex", alignItems:"end", justifyContent:"space-between"}}>
<Box sx={{display:"flex", alignItems:"center", gap:'10px' }}>
<img src={img2} alt="" />
<Box>
<Typography sx={{fontSize:{lg:"12px",xs:"10px"}, color:"#E4E4E7", fontWeight:"300",  lineHeight:"150%"}} variant='h1'>{t("text7")}</Typography>
<Typography sx={{fontSize:{lg:"13px",xs:"10px"}, color:"#E4E4E7", fontWeight:"400",  lineHeight:"150%"}} variant='h1'>{t("text8")}</Typography>
</Box>
</Box>
<Typography sx={{fontSize:{lg:"16px",xs:"14px"}, color:"#E4E4E7", fontWeight:"500", lineHeight:"150%"}} variant='h1'>{t("text9")}</Typography>

</Box>
<Typography sx={{fontSize:{lg:"14px",xs:"12px"}, color:"#E4E4E7", fontWeight:"300", marginTop:"20px", lineHeight:"150%"}} variant='h1'>{t("text10")}</Typography>

<Box sx={{height:{lg:"144px",xs:"103px"}, border:'1px solid #262626', marginTop:"15px", borderRadius:"7px", backgroundColor:"#1C1C1C", display:"flex", flexWrap:"wrap"}}>
<Box sx={{width:{lg:"176px",xs:"128px"}, height:{lg:"78px",xs:"59px"}, padding:{lg:"13px",xs:"10px"},borderBottom:"1px solid #262626",borderRight:"1px solid #262626"}}>
<Box sx={{display:"flex",alignItems:"center", gap:'10px'}}>
<img src={img3} alt="" />
<Typography sx={{fontSize:{lg:"12px",xs:"10px"}, color:"#FFFFFF", fontWeight:"400", lineHeight:"150%"}} variant='h1'>{t("text11")}</Typography>
</Box>
<Typography sx={{fontSize:{lg:"12px",xs:"9px"}, color:"#E4E4E7", fontWeight:"300", marginTop:{lg:"10px",xs:"4px"}, lineHeight:"150%"}} variant='h1'>{t("text12")}</Typography>

</Box>

<Box sx={{width:{lg:"176px",xs:"128px"}, height:{lg:"78px",xs:"59px"}, padding:{lg:"13px",xs:"10px"},borderBottom:"1px solid #262626"}}>
<Box sx={{display:"flex",alignItems:"center", gap:'10px'}}>
<img src={img4} alt="" />
<Typography sx={{fontSize:{lg:"12px",xs:"10px"}, color:"#FFFFFF", fontWeight:"400", lineHeight:"150%"}} variant='h1'>{t("text13")}</Typography>
</Box>
<Typography sx={{fontSize:{lg:"12px",xs:"9px"}, color:"#E4E4E7", fontWeight:"300", marginTop:{lg:"10px",xs:"4px"}, lineHeight:"150%"}} variant='h1'>{t("text14")}</Typography>

</Box>

<Box sx={{width:{lg:"176px",xs:"128px"}, height:{lg:"62px",xs:"46px"}, padding:{lg:"13px",xs:"10px"},borderRight:"1px solid #262626"}}>

<Typography sx={{fontSize:{lg:"14px",xs:"11px"}, color:"#E4E4E7", fontWeight:"300", marginTop:{lg:"10px",xs:"4px"}, lineHeight:"150%"}} variant='h1'>{t("text15")}</Typography>

</Box>
<Box sx={{width:{lg:"176px",xs:"128px"}, height:{lg:"62px",xs:"46px"}, padding:{lg:"13px",xs:"10px"}}}>

<Typography sx={{fontSize:{lg:"14px",xs:"11px"}, color:"#E4E4E7", fontWeight:"300", marginTop:{lg:"10px",xs:"4px"}, lineHeight:"150%"}} variant='h1'>{t("text16")}</Typography>
</Box>
</Box>
<Button sx={{height:{lg:"41px",xs:"30px"}, marginTop:"15px", width:"100%", borderRadius:{lg:"56px",xs:"42px"}, backgroundColor:"#22251B", fontSize:"12px", color:"#D1FF4D"}}>
{t("text17")}
</Button>

</Box>
<img className='absolute lg:left-285 lg:top-40 z-[-1] top-152 lg:w-75 w-55 left-42' src={img1} alt="" />
<Box sx={{width:{lg:"149px",xs:"125px"}, height:{lg:"60px",xs:"44px"}, borderRadius:"8px", backgroundColor:"#22251B", padding:{lg:"13px",xs:"10px"} ,display:"flex", alignItems:"center", gap:"10px", position:"absolute", top:{lg:"130px",xs:"600px"}, left:{lg:"850px",xs:"10px"}}}>
<img src={img5} alt="" />
<Box>
  <Typography sx={{fontSize:{lg:"14px",xs:"11px"}, color:"#FFFFFF", fontWeight:"400", lineHeight:"150%"}} variant='h1'>{t("text18")}</Typography>
  <Typography sx={{fontSize:{lg:"11x",xs:"8px"}, color:"#E4E4E7", fontWeight:"300", lineHeight:"150%"}} variant='h1'>{t("text19")}</Typography>

</Box>
</Box>

<Box sx={{width:{lg:"294px",xs:"219px"}, height:{lg:"55px",xs:"41px"}, padding:{lg:"8px",xs:"6px", backgroundColor:"#22251B"}, borderRadius:{lg:"55px",xs:"41px"}, display:"flex",alignItems:"center", justifyContent:"space-between", position:"absolute", top:{lg:"700px",xs:"1050px"}, left:{lg:"1070px",xs:"160px"}}}>
  <Typography sx={{fontSize:{lg:"12.4px",xs:"9px"}, color:"#FFFFFF", fontWeight:"400", lineHeight:"150%"}} variant='h1'>{t("text20")}</Typography>
<Box sx={{width:{lg:"140px",xs:"104px"}, height:{lg:"41px",xs:"30px"}, borderRadius:{lg:"37px",xs:"30px"}, backgroundColor:"#1A1A1A", border:'1px solid #262626' ,display:"flex", alignItems:"center", padding:{lg:"6px",xs:"5px"}, justifyContent:"space-between"}}>
<img src={img6} alt="" />
<img src={img6} alt="" />
<img src={img6} alt="" />
<img className='lg:block hidden' src={img6} alt="" />
</Box>
</Box>
</Box>

<Box sx={{display:'flex', flexDirection:{lg:'row',xs:"column"}, alignItems:{lg:"end",xs:"center"}, justifyContent:"space-between", marginTop:{lg:"250px",xs:"100px"}}}>
<Box sx={{width:{lg:"831px",xs:"100%"}}}>
    <Typography sx={{fontSize:{lg:"48px",xs:"38px"}, textAlign:{lg:"start",xs:'center'}, color:"#FFFFFF", fontWeight:"500", lineHeight:"150%"}} variant='h1'>{t("text21")} <span className='text-[#CAFF33]'>{t("text22")}</span></Typography>
    <Typography sx={{fontSize:{lg:"18px",xs:"16px"}, textAlign:{lg:"start",xs:'center'}, color:"#B3B3B3", marginTop:"10px", fontWeight:"300", lineHeight:"150%"}} variant='h1'>{t("text23")}</Typography>
</Box>
<Box sx={{width:{lg:"299px",xs:"299px"},height:"65px", borderRadius:"82px", border:"1px solid #262626", backgroundColor:"#1C1C1C", padding:"12px", display:"flex", marginTop:{lg:"0px",xs:"15px"}}}>
<Button sx={{width:"139px", height:"41px", backgroundColor:"#CAFF33", borderRadius:"140px", fontSize:"12px", color:"#1C1C1C", fontWeight:"400", padding:"10px" ,}}>
{t("text24")}
</Button>
<Button sx={{width:"139px", height:"41px", backgroundColor:"transparent", borderRadius:"140px", fontSize:"12px", color:"#FFFFFF", fontWeight:"400", padding:"10px",":hover":{color:"#1C1C1C",backgroundColor:"#CAFF33"}}}>
{t("text31")}
</Button>
</Box>
</Box>

<Card/>

    <Typography sx={{fontSize:{lg:"48px",xs:"38px"}, textAlign:{lg:"start",xs:'center'}, color:"#CAFF33", fontWeight:"500", lineHeight:"150%", marginTop:{lg:"150px",xs:"100px"}}} variant='h1'>{t("text32")}</Typography>
    <Typography sx={{fontSize:{lg:"16px",xs:"14px"}, textAlign:{lg:"start",xs:'center'}, color:"#B3B3B3", fontWeight:"300", lineHeight:"150%", marginTop:"10px"}} variant='h1'>{t("text33")}</Typography>

<UseCase/>
<Box sx={{width:{lg:"1030px",xs:"100%"}, marginTop:{lg:"150px",xs:"60px"}}}>
    <Typography sx={{fontSize:{lg:"48px",xs:"38px"}, textAlign:{lg:"start",xs:'center'}, color:"#FFFFFF", fontWeight:"500", lineHeight:"150%"}} variant='h1'>{t("text21")} <span className='text-[#CAFF33]'>{t("text53")}</span></Typography>
    <Typography sx={{fontSize:{lg:"17px",xs:"14px"}, textAlign:{lg:"start",xs:'center'}, color:"#B3B3B3", marginTop:"10px", fontWeight:"300", lineHeight:"150%"}} variant='h1'>{t("text54")}</Typography>
</Box>

<Featurs/>

<Box sx={{width:{lg:"1030px",xs:"100%"}, marginTop:{lg:"150px",xs:"60px"}}}>
    <Typography sx={{fontSize:{lg:"48px",xs:"38px"}, textAlign:{lg:"start",xs:'center'}, color:"#CAFF33", fontWeight:"500", lineHeight:"150%"}} variant='h1'>{t("text66")} <span className='text-[#FFFFFF]'>{t("text67")}</span></Typography>
    <Typography sx={{fontSize:{lg:"17px",xs:"14px"}, textAlign:{lg:"start",xs:'center'}, color:"#B3B3B3", marginTop:"10px", fontWeight:"300", lineHeight:"150%"}} variant='h1'>{t("text68")}</Typography>
</Box>

<Frequently/>


<Box sx={{display:'flex', flexDirection:{lg:'row',xs:"column"}, alignItems:{lg:"end",xs:"center"}, justifyContent:"space-between", marginTop:{lg:"250px",xs:"100px"}}}>
<Box sx={{width:{lg:"831px",xs:"100%"}}}>
    <Typography sx={{fontSize:{lg:"48px",xs:"38px"}, textAlign:{lg:"start",xs:'center'}, color:"#FFFFFF", fontWeight:"500", lineHeight:"150%"}} variant='h1'>{t("text21")} <span className='text-[#CAFF33]'>{t("text76")}</span></Typography>
    <Typography sx={{fontSize:{lg:"16px",xs:"16px"}, textAlign:{lg:"start",xs:'center'}, color:"#B3B3B3", marginTop:"10px", fontWeight:"300", lineHeight:"150%"}} variant='h1'>{t("text77")}</Typography>
</Box>
<Box sx={{width:{lg:"299px",xs:"299px"},height:"65px", borderRadius:"82px", border:"1px solid #262626", backgroundColor:"#1C1C1C", padding:"12px", display:"flex", marginTop:{lg:"0px",xs:"15px"}}}>
<Button sx={{width:"139px", height:"41px", backgroundColor:"#CAFF33", borderRadius:"140px", fontSize:"12px", color:"#1C1C1C", fontWeight:"400", padding:"10px" ,}}>
{t("text24")}
</Button>
<Button sx={{width:"139px", height:"41px", backgroundColor:"transparent", borderRadius:"140px", fontSize:"12px", color:"#FFFFFF", fontWeight:"400", padding:"10px",":hover":{color:"#1C1C1C",backgroundColor:"#CAFF33"}}}>
{t("text31")}
</Button>
</Box>
</Box>

<Testimonials/>


<Box sx={{marginTop:"50px", borderRadius:"20px", height:{lg:"223px"}, border:"1px solid #262626",backgroundImage: 'radial-gradient(circle at 10% 0%, rgba(202, 255, 51, 0.1) 0%, rgba(26, 26, 26, 0) 20%)', padding:{lg:"60px",xs:"30px"}, display:"flex", flexDirection:{lg:"row",xs:"column"}, alignItems:"center", justifyContent:"space-between"}}>
<Box sx={{width:{lg:"874px",xs:"100%"}}}>
    <Typography sx={{fontSize:{lg:"30px",xs:"24px"}, textAlign:{lg:"start",xs:'center'}, color:"#FFFFFF", fontWeight:"500", lineHeight:"150%"}} variant='h1'>{t("text80")} <span className='text-[#CAFF33]'>{t("text81")}</span></Typography>
    <Typography sx={{fontSize:{lg:"17px",xs:"14px"}, textAlign:{lg:"start",xs:'center'}, color:"#B3B3B3", marginTop:"10px", fontWeight:"300", lineHeight:"150%"}} variant='h1'>{t("text82")}</Typography>
</Box>
<Button sx={{width:{lg:"136px",xs:"144px"}, display:{lg:"inline",xs:"block"}, margin:{lg:"0px",xs:"auto"}, marginTop:{lg:"0px",xs:"20px"}, height:"49px", backgroundColor:"#CAFF33", borderRadius:"82px", color:"#1C1C1C"}}>
{t("text83")}
</Button>
</Box>

<Crud/>

   </main>
   
   </>
  )
}
