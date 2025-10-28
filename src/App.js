import './App.css';

import React from "react";
import { Grid, Typography, Paper } from "@mui/material";
import { BrowserRouter as Router, Route, Routes, Navigate } from "react-router-dom"; 

// Thêm TopBarProvider và useTopBar
import { TopBarProvider } from "./components/TopBarContext"; 
import models from "./modelData/models"; // Import models để lấy ID người dùng đầu tiên

import TopBar from "./components/TopBar";
import UserDetail from "./components/UserDetail";
import UserList from "./components/UserList";
import UserPhotos from "./components/UserPhotos";

const App = (props) => {
  const firstUser = models.userListModel()[0];
  const defaultUserId = firstUser ? firstUser._id : null;

  return (
    <Router>
      <TopBarProvider> {/* Bọc ứng dụng bằng TopBarProvider */}
        <div>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TopBar />
            </Grid>
            <div className="main-topbar-buffer" /> 
            
            {/* SIDEBAR / MASTER */}
            <Grid item sm={3}>
              <Paper className="main-grid-item">
                <UserList /> 
              </Paper>
            </Grid>

            {/* CONTENT / DETAIL */}
            <Grid item sm={9}>
              <Paper className="main-grid-item">
                <Routes>
                  
                  {/* TUYẾN ĐƯỜNG MẶC ĐỊNH /: Chuyển hướng đến chi tiết người dùng đầu tiên */}
                  {defaultUserId ? (
                    <Route 
                      path="/" 
                      element={<Navigate to={`/users/${defaultUserId}`} replace />} 
                    />
                  ) : (
                    <Route path="/" element={
                        <Typography variant="h5" style={{ padding: 20 }}>
                            Chưa có dữ liệu người dùng.
                        </Typography>
                    } />
                  )}

                  {/* TUYẾN ĐƯỜNG /users/:userId */}
                  <Route
                    path="/users/:userId"
                    element={<UserDetail />}
                  />
                  
                  {/* TUYẾN ĐƯỜNG /photos/:userId */}
                  <Route
                    path="/photos/:userId"
                    element={<UserPhotos />}
                  />
                  
                  {/* XỬ LÝ TUYẾN ĐƯỜNG /users (chuyển hướng đến người dùng đầu tiên) */}
                  <Route 
                      path="/users" 
                      element={<Navigate to={`/users/${defaultUserId}`} replace />} 
                  />
                  
                </Routes>
              </Paper>
            </Grid>
          </Grid>
        </div>
      </TopBarProvider>
    </Router>
  );
}

export default App;