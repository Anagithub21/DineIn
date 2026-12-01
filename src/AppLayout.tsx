import React from 'react';
import ReactDOM from 'react-dom/client';
import Header from './components/layouts/Header';
import Body from './components/main/body';

const AppLayout = () => {
  return (
    <div>
      <Header/>
      <Body/>
    </div>
    )
}

export default AppLayout;