import { Box, Button, Typography, Menu, MenuItem, Drawer, IconButton, List, ListItem } from '@mui/material';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronDown, Menu as MenuIcon, X } from 'lucide-react'; 
import logo from "../assets/Logo (17).png";

export default function Header() {
  const { t, i18n } = useTranslation();
  
  // Ҳолат барои интихоби забон
  const [anchorEl, setAnchorEl] = useState(null);
  const openLang = Boolean(anchorEl);

  // Ҳолат барои Drawer (менюи мобилӣ)
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLangClick = (event) => setAnchorEl(event.currentTarget);
  
  const handleLangClose = (lang) => {
    setAnchorEl(null);
    if (lang) {
      i18n.changeLanguage(lang);
      localStorage.setItem("i18nextLng", lang);
    }
  };

  const toggleDrawer = (open) => () => {
    setMobileOpen(open);
  };

  const languages = {
    en: { name: 'English', flag: 'https://flagcdn.com/w20/us.png' },
    ru: { name: 'Русский', flag: 'https://flagcdn.com/w20/ru.png' },
  };

  const navItems = ["home", "careers", "About", "Security"];

  return (
    <>
      <Box sx={{
        maxWidth: { lg: "1280px", xs: "95%" },
        margin: "auto",
        height: { lg: "73px", xs: "68px" },
        borderRadius: "100px",
        border: "1px solid #262626",
        backgroundColor: "#1C1C1C",
        marginTop: "20px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "24px"
      }}>
        <img src={logo} alt="logo" style={{ height: '30px' }} />

        {/* Desktop Navigation */}
        <Box sx={{ display: { lg: "flex", xs: "none" }, gap: "25px", alignItems: "center" }}>
          {navItems.map((item) => (
            <Typography key={item} sx={{ fontSize: "14px", color: "#FFFFFF", fontWeight: "400", cursor: "pointer", '&:hover': { color: '#CAFF33' } }}>
              {t(item)}
            </Typography>
          ))}
        </Box>

        <Box sx={{ gap: "20px", display: "flex", alignItems: "center" }}>
          
          {/* Language Switcher (Ҳам дар Desktop ва ҳам дар Mobile мемонад) */}
          <Box>
            <Button
              onClick={handleLangClick}
              endIcon={<ChevronDown size={18} color="#CAFF33" strokeWidth={2.5} />}
              sx={{
                backgroundColor: '#1A1A1A',
                color: 'white',
                border: '1px solid #262626',
                borderRadius: '100px',
                textTransform: 'none',
                height: "40px",
                px: 2,
                '&:hover': { borderColor: '#CAFF33' },
              }}
            >
              <Box component="img" src={languages[i18n.language]?.flag || languages['en'].flag} sx={{ width: 18, mr: 1 }} />
              <Typography sx={{ fontSize: '14px', display: { xs: "none", sm: "block" } }}>
                {languages[i18n.language]?.name}
              </Typography>
            </Button>

            <Menu
              anchorEl={anchorEl}
              open={openLang}
              onClose={() => handleLangClose()}
              PaperProps={{
                sx: { backgroundColor: '#1C1C1C', color: 'white', border: '1px solid #262626' }
              }}
            >
              <MenuItem onClick={() => handleLangClose('en')}>
                <img src="https://flagcdn.com/w20/us.png" width="20" style={{ marginRight: '10px' }} /> English
              </MenuItem>
              <MenuItem onClick={() => handleLangClose('ru')}>
                <img src="https://flagcdn.com/w20/ru.png" width="20" style={{ marginRight: '10px' }} /> Русский
              </MenuItem>
            </Menu>
          </Box>

          {/* Desktop Login/SignUp */}
          <Box sx={{ display: { lg: "flex", xs: "none" }, alignItems: "center", gap: "20px" }}>
            <Typography sx={{ fontSize: "14px", color: "#FFFFFF", cursor: "pointer" }}>{t("SignUp")}</Typography>
            <Button sx={{
              width: "87px", height: "45px", borderRadius: "82px",
              backgroundColor: "#CAFF33", color: "#1C1C1C", textTransform: 'none'
            }}>
              {t("Login")}
            </Button>
          </Box>

          {/* Mobile Menu Button (Дар телефон ба ҷои Login пайдо мешавад) */}
          <IconButton 
            onClick={toggleDrawer(true)}
            sx={{ display: { lg: "none", xs: "flex" }, color: "#CAFF33" }}
          >
            <MenuIcon size={28} />
          </IconButton>
        </Box>
      </Box>

      {/* --- MOBILE DRAWER --- */}
   <Drawer
  anchor="right"
  open={mobileOpen}
  onClose={toggleDrawer(false)}
  SlotProps={{
    backdrop: {
      sx: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)', // Заминаи пушти менюро боз ҳам тиратар кардем
        backdropFilter: 'blur(6px)', // Эффекти хира (blur) барои диққати бештар ба меню
      },
    },
  }}
  PaperProps={{
    sx: {
      width: { xs: '75%', sm: '60%', md: '50%' },
      backgroundColor: '#1A1A1A', // РАНГИ АСОСӢ КИ ХОСТЕД
      backgroundImage: 'radial-gradient(circle at 100% 0%, rgba(202, 255, 51, 0.08) 0%, transparent 40%)', 
      color: '#FFFFFF',
      padding: '40px 24px',
      borderLeft: '1px solid #262626',
      display: 'flex',
      flexDirection: 'column',
      boxShadow: '-10px 0px 40px rgba(0,0,0,0.5)',
    }
  }}
>
  <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 4 }}>
    <IconButton 
      onClick={toggleDrawer(false)} 
      sx={{ 
        color: '#CAFF33', 
        border: '1px solid #262626',
        backgroundColor: '#1C1C1C',
        '&:hover': { backgroundColor: '#CAFF33', color: '#1A1A1A' }
      }}
    >
      <X size={24} />
    </IconButton>
  </Box>

  <Box sx={{ mb: 6, px: 2 }}>
    <img src={logo} alt="YourBank Logo" style={{ height: '32px' }} />
  </Box>

  <List sx={{ flexGrow: 1 }}>
    {navItems.map((item) => (
      <ListItem 
        key={item} 
        disablePadding 
        onClick={toggleDrawer(false)}
        sx={{ mb: 1 }}
      >
        <Typography sx={{ 
          fontSize: "24px", 
          color: "#FFFFFF", 
          fontWeight: "300",
          width: '100%', 
          py: 2,
          px: 2,
          borderBottom: '1px solid #262626', 
          cursor: "pointer",
          transition: '0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': { 
            color: '#CAFF33', 
            paddingLeft: '30px',
            backgroundColor: 'rgba(202, 255, 51, 0.02)',
            borderBottom: '1px solid #CAFF33'
          }
        }}>
          {t(item)}
        </Typography>
      </ListItem>
    ))}
  </List>

  <Box sx={{ mt: 'auto', p: 2, display: 'flex', flexDirection: 'column', gap: 2 }}>
    <Button 
      onClick={toggleDrawer(false)}
      sx={{ 
        color: '#FFFFFF', 
        fontSize: '18px', 
        textTransform: 'none',
        fontWeight: '300',
        '&:hover': { color: '#CAFF33' }
      }}
    >
      {t("SignUp")}
    </Button>

    <Button sx={{
      width: "100%", 
      height: "58px", 
      borderRadius: "100px",
      backgroundColor: "#CAFF33", 
      color: "#1A1A1A", 
      fontWeight: '600',
      fontSize: '18px',
      textTransform: 'none',
      boxShadow: '0px 10px 30px rgba(202, 255, 51, 0.15)',
      '&:hover': { 
        backgroundColor: '#D6FF66',
        transform: 'translateY(-2px)'
      },
      transition: 'all 0.3s ease'
    }}>
      {t("Login")}
    </Button>
  </Box>
</Drawer>
    </>
  );
}