import React, {useEffect, useState, useRef} from 'react';
import './index.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter } from "react-router-dom";
import AppRoutes from './components/app_routes';
import { UserProvider } from "./context/UserContext";
import { CableProvider } from './context/CableContext';
import { useCable } from './context/CableContext';
import { Provider } from 'react-redux';
import { store } from './app/store'


function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <UserProvider>
          <CableProvider>
            <AppRoutes />
          </CableProvider>
        </UserProvider>
      </BrowserRouter>
    </Provider>
  );
}
export default App;
