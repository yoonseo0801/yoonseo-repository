import { useState } from 'react'
import './App.css'
import MainMenu from './component/MainMenu';
import {BrowserRouter as Router, Routes, Route} from "react-router-dom";
import Info from './component/study1/Info';
import Board from './component/study1/Board';
import Member from './component/study1/Member';
import Store from './component/study1/Store';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     
      <Router>
        <Routes>
          <Route path='/' element={<MainMenu/>}/>
          <Route path='/propstate' element={<Info/>}/>
          <Route path='/boardMake' element={<Board/>}/>
          <Route path='/member' element={<Member/>}/>
          <Route path='/store/*' element={<Store/>}/>
        </Routes>
      </Router>
    </>
  )
}

export default App
