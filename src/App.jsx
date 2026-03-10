import './App.css'
import Nav from './Components/Nav/Nav'
import Progress from './Components/Body/progress';
import Body from './Components/Body/Body';
import { useState } from 'react';
import Footer from './Components/Footer/Footer';
const reqProblems = async()=>{
  const res = await fetch('Customer.json');
  return res.json();
}
const resProblems = reqProblems();

function App() {

  const [countPS, setCountPS] = useState(0); 
  const [countS, setCountS] = useState(0);
  const handlePS=()=>setCountPS(countPS+1);
  const handleS=()=>setCountS(countS+1);
  const handlePSM=()=>setCountPS(countPS-1);
  return (
    <>
    <Nav></Nav>
    <Progress countPS={countPS} countS={countS}></Progress>
    <Body 
        resProblems={resProblems}
        handlePS={handlePS}
        handleS={handleS}
        handlePSM={handlePSM}
    >
    </Body>
    <Footer></Footer>
    </>
  )
}

export default App
