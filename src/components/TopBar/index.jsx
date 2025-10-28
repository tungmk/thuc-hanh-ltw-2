import React from "react";
import { AppBar, Toolbar, Typography } from "@mui/material";
import { useTopBar } from "../TopBarContext"; // Import hook TopBar

import "./styles.css";

const MY_NAME = "Đặng Thanh Tùng"; 

function TopBar () {
  // Lấy ngữ cảnh hiện tại từ Context
  const { contextName } = useTopBar(); 

  return (
    <AppBar className="topbar-appBar" position="absolute">
      <Toolbar>
        {/* LEFT SIDE: Tên của bạn */}
        <Typography 
          variant="h5" 
          color="inherit" 
          style={{ flexGrow: 1 }} 
        >
          {MY_NAME}
        </Typography>
        
        {/* RIGHT SIDE: Ngữ cảnh ứng dụng (Tên người dùng hoặc "Photos of...") */}
        <Typography variant="h6" color="inherit">
          {contextName}
        </Typography>
      </Toolbar>
    </AppBar>
  );
}

export default TopBar;