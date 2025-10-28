import { createContext, useState, useContext } from 'react';
import React from 'react';

const TopBarContext = createContext({
  contextName: 'Home',
  setContextName: () => {},
});

export const TopBarProvider = ({ children }) => {
  // Trạng thái lưu trữ tiêu đề hiển thị bên phải TopBar
  const [contextName, setContextName] = useState('Home');

  const contextValue = {
    contextName,
    setContextName,
  };

  return (
    <TopBarContext.Provider value={contextValue}>
      {children}
    </TopBarContext.Provider>
  );
};

export const useTopBar = () => {
  return useContext(TopBarContext);
};