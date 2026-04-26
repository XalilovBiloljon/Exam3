import React from 'react';
import { Box, Typography, IconButton } from '@mui/material';
import { useTranslation } from 'react-i18next';
import textImg from "../assets/Text.png";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

export default function Testimonials() {
  const { t } = useTranslation();

  const reviews = [
    { id: 1, text: "text78", author: "text79" },
    { id: 2, text: "text78", author: "text79" },
    { id: 3, text: "text78", author: "text79" },
    { id: 4, text: "text78", author: "text79" },
    { id: 4, text: "text78", author: "text79" },
    { id: 4, text: "text78", author: "text79" },
  ];

  return (
    <Box sx={{ 
      width: "100%", 
      py: 4, 
      position: 'relative', 
      px: { lg: '60px', xs: 0 } 
    }}>
      <Swiper
        spaceBetween={20}
        centeredSlides={true}
        autoplay={{ delay: 2500, disableOnInteraction: false }}
        loop={true}
        pagination={{
          clickable: true,
          el: '.custom-pagination',
        }}
        navigation={{
          nextEl: '.swiper-button-next-custom',
          prevEl: '.swiper-button-prev-custom',
        }}
        breakpoints={{
          0: { slidesPerView: 1 },
          900: { slidesPerView: 2 },
          1200: { slidesPerView: 3 },
        }}
        modules={[Autoplay, Pagination, Navigation]}
        style={{ paddingBottom: '50px' }}
      >
        {reviews.map((item) => (
          <SwiperSlide key={item.id}>
            <Box sx={{
              height: { lg: "292px", xs: "273px" }, 
              border: "1px solid #262626", 
              borderRadius: "12px",
              backgroundColor: "#1C1C1C",
              padding: "20px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: 'center'
            }}>
              <img src={textImg} alt="" style={{ marginTop: '10px' }} />
              <Typography sx={{ color: "#FFFFFF", mt: 3, textAlign: "center", fontSize: '15px' }}>
                {t(item.text)}
              </Typography>
              <Typography sx={{ color: "#CAFF33", mt: 4, fontWeight: '500' }}>
                {t(item.author)}
              </Typography>
            </Box>
          </SwiperSlide>
        ))}
      </Swiper>

      <IconButton 
        className="swiper-button-prev-custom"
        sx={{ 
          position: { lg: 'absolute', xs: 'static' },
          left: '0px',
          top: '50%',
          transform: { lg: 'translateY(-50%)', xs: 'none' },
          zIndex: 10,
          border: '1px solid #262626', 
          color: '#CAFF33',
          backgroundColor: '#1C1C1C',
          '&:hover': { backgroundColor: '#262626' },
          display: { lg: 'flex', xs: 'none' } 
        }}
      >
        <ChevronLeft size={24} />
      </IconButton>

      <IconButton 
        className="swiper-button-next-custom"
        sx={{ 
          position: { lg: 'absolute', xs: 'static' },
          right: '0px',
          top: '50%',
          transform: { lg: 'translateY(-50%)', xs: 'none' },
          zIndex: 10,
          border: '1px solid #262626', 
          color: '#CAFF33',
          backgroundColor: '#1C1C1C',
          '&:hover': { backgroundColor: '#262626' },
          display: { lg: 'flex', xs: 'none' }
        }}
      >
        <ChevronRight size={24} />
      </IconButton>

      <Box sx={{ 
        display: { lg: 'none', xs: 'flex' }, 
        justifyContent: 'center', 
        alignItems: 'center',
        gap: 3, 
        mt: 2 
      }}>
        <IconButton className="swiper-button-prev-custom" sx={{ border: '1px solid #262626', color: '#CAFF33' }}>
          <ChevronLeft size={24} />
        </IconButton>

        <Box className="custom-pagination" sx={{ display: 'flex', gap: '8px' }} />

        <IconButton className="swiper-button-next-custom" sx={{ border: '1px solid #262626', color: '#CAFF33' }}>
          <ChevronRight size={24} />
        </IconButton>
      </Box>

      <style>{`
        .custom-pagination {
          display: flex;
          justify-content: center;
          margin-top: 10px;
        }
        .swiper-pagination-bullet {
          background: #262626 !important;
          opacity: 1 !important;
          width: 8px;
          height: 8px;
        }
        .swiper-pagination-bullet-active {
          background: #CAFF33 !important;
          width: 24px !important;
          border-radius: 4px !important;
          transition: width 0.3s ease !important;
        }
      `}</style>
    </Box>
  );
}