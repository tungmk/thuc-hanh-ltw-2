import React from "react";
import { Link } from "react-router-dom"; 
import {
  Divider,
  List,
  ListItem,
  ListItemText,
  Typography,
} from "@mui/material";

import "./styles.css";
import models from "../../modelData/models"; // Đường dẫn chính xác: Thoát khỏi UserList -> components -> src/modelData/models.js

function UserList() {
  const users = models.userListModel();
  
  return (
    <List component="nav">
      {users.map((user) => (
        <React.Fragment key={user._id}>
          <ListItem 
            button 
            component={Link} 
            to={`/users/${user._id}`} 
          >
            <ListItemText primary={`${user.first_name} ${user.last_name}`} />
          </ListItem>
          <Divider />
        </React.Fragment>
      ))}
    </List>
  );
}

export default UserList;