import React, { useEffect } from "react";
import { Typography, Paper, Link as MuiLink } from "@mui/material";
import { useParams, Link } from "react-router-dom"; 
import models from "../../modelData/models"; 
import { useTopBar } from "../TopBarContext"; // Import hook TopBar

import "./styles.css";

function UserDetail() {
    const { userId } = useParams();
    const user = models.userModel(userId);
    const { setContextName } = useTopBar(); 

    const fullName = user ? `${user.first_name} ${user.last_name}` : "User Not Found";

    // Cập nhật TopBar Context
    useEffect(() => {
        setContextName(fullName); 
    }, [userId, fullName, setContextName]); 

    if (!user) {
        return (
            <Typography variant="h5" style={{ padding: 20 }}>
                Người dùng có ID: {userId} không tồn tại.
            </Typography>
        );
    }

    return (
        <Paper style={{ padding: 20, margin: 20, maxWidth: 600 }}>
            <Typography variant="h4" gutterBottom>
                {fullName}
            </Typography>

            <Typography variant="body1">
                **Nghề nghiệp:** {user.occupation}
            </Typography>
            <Typography variant="body1" gutterBottom>
                **Địa điểm:** {user.location}
            </Typography>

            <Typography variant="subtitle1" style={{ marginTop: 15, fontWeight: 'bold' }}>
                Mô tả
            </Typography>
            <Typography variant="body2" gutterBottom style={{ fontStyle: 'italic' }}>
                {user.description}
            </Typography>
            
            {/* Liên kết chuyển sang xem ảnh */}
            <MuiLink 
                component={Link} 
                to={`/photos/${userId}`} 
                variant="button"
                style={{ marginTop: 20, display: 'block' }}
            >
                Xem Ảnh của {user.first_name}
            </MuiLink>
        </Paper>
    );
}

export default UserDetail;