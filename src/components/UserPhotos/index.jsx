import React, { useEffect } from "react";
import { useParams, Link } from "react-router-dom"; 
import {
  Typography,
  Paper,
  Divider,
  List,
  ListItem,
  ListItemText,
  Card,
  CardMedia,
  CardContent,
  Box,
  Link as MuiLink // Dùng MuiLink cho liên kết bên ngoài nếu cần, nhưng dùng Link cho nội bộ
} from "@mui/material";
import models from "../../modelData/models"; 
import { useTopBar } from "../TopBarContext"; // Import hook TopBar

import "./styles.css";

const IMAGE_PATH_BASE = "/images/"; 

// Helper function để định dạng ngày tháng thân thiện
const formatDateTime = (isoString) => {
  if (!isoString) return 'N/A';
  const date = new Date(isoString);
  return date.toLocaleString(); 
};


function UserPhotos() {
  const { userId } = useParams();
  const photos = models.photoOfUserModel(userId);
  const user = models.userModel(userId); 
  const { setContextName } = useTopBar(); // Lấy hàm cập nhật

  // Cập nhật TopBar Context
  useEffect(() => {
    const userName = user ? `${user.first_name} ${user.last_name}` : "User Not Found";
    setContextName(`Photos of ${userName}`); 
  }, [userId, user, setContextName]); 

  if (!user) {
    return (
      <Typography variant="h5" style={{ padding: 20 }}>
        Người dùng có ID: {userId} không tồn tại.
      </Typography>
    );
  }

  // ... (Phần render JSX giữ nguyên như giải pháp trước)

  return (
    <Box sx={{ padding: 2 }}>
      <Typography variant="h4" gutterBottom>
        Ảnh của {user.first_name} {user.last_name}
      </Typography>
      <Divider sx={{ mb: 2 }} />

      {photos.map((photo) => (
        <Card key={photo._id} sx={{ marginBottom: 4, maxWidth: 800 }}>
          {/* A. HIỂN THỊ ẢNH */}
          <CardMedia
            component="img"
            image={IMAGE_PATH_BASE + photo.file_name}
            alt={`Photo by ${user.first_name}`}
            sx={{ maxHeight: 500, objectFit: 'contain' }}
          />

          <CardContent>
            <Typography variant="caption" color="text.secondary" gutterBottom>
              Thời gian tạo: {formatDateTime(photo.date_time)}
            </Typography>

            {/* B. HIỂN THỊ BÌNH LUẬN */}
            {photo.comments && photo.comments.length > 0 && (
              <Box sx={{ mt: 2, borderTop: '1px solid #ccc', pt: 1 }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                  Bình luận:
                </Typography>
                <List dense>
                  {photo.comments.map((comment) => (
                    <ListItem key={comment._id} disablePadding>
                      <ListItemText 
                        primary={comment.comment}
                        secondary={
                          <Typography variant="caption" color="text.secondary">
                            Bởi: 
                            <Link 
                              to={`/users/${comment.user._id}`} 
                              style={{ marginLeft: 4, fontWeight: 'bold' }}
                            >
                              {comment.user.first_name} {comment.user.last_name}
                            </Link> 
                            {" — "} 
                            {formatDateTime(comment.date_time)}
                          </Typography>
                        }
                      />
                    </ListItem>
                  ))}
                </List>
              </Box>
            )}
            {/* Trường hợp không có bình luận */}
            {(!photo.comments || photo.comments.length === 0) && (
              <Typography variant="body2" sx={{ mt: 2, fontStyle: 'italic' }}>
                (Không có bình luận nào cho ảnh này)
              </Typography>
            )}
            
          </CardContent>
        </Card>
      ))}
    </Box>
  );
}

export default UserPhotos;