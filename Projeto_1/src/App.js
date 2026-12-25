import React, { use, useState } from 'react';
import './App.css';
import CadastrarJogadores from './Components/CadastrarJogadores';
import logo from './assets/logo.jpg';

const App = () => {
  return(
    <div className="App">  
        <img src={logo} className="App-logo" alt="logo" />
      <CadastrarJogadores />

    </div>
  
  );
}

export default App;
