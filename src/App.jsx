import './App.css'
import Nav from './Components/Nav/Nav'
import Progress from './Components/Body/progress';
import Body from './Components/Body/Body';
const reqProblems = async()=>{
  const res = await fetch('Customer.json');
  return res.json();
}

const resProblems = reqProblems();

function App() {

  return (
    <>
    <Nav></Nav>
    <Progress></Progress>
    <Body resProblems={resProblems}></Body>
    </>
  )
}

export default App
