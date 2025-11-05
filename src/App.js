import { useState } from 'react';
import './App.css';
import About from './components/About';
import Navbar from './components/Navbar';
import Textforms from './components/Textforms';
import Alert from './components/Alert';

import{
  BrowserRouter as Router,
  Switch,
  Route,
  Link
} from "react-router-dom"

function App() {
  const[mode, setMode] = useState("light")
  const[text, setText] = useState('Enable Dark Mode')
  const[alert, setalert]= useState(null)

  const showAlert = (message, type)=> {
    setalert({
      msg: message,
      Type: type
    })
    setTimeout(()=>{
      setalert(null);
    }, 2000)
  }

  const toggleMode = ()=> {
    if(mode === 'light'){
      setMode('dark');
      setText('Enable Light mode')
      document.body.style.backgroundColor = '#042743'
      showAlert("Dark mode has been enabled", "sucess")
      document.title = 'Team_unknown - Dark mode'
    }
    else{
      setMode('light');
      setText('Enable Dark Mode')
      document.body.style.backgroundColor = 'white'
      showAlert("Light mode has been enabled", "sucess")
      document.title = 'Team_unknown - Light mode'
    }
  }
  return (
    <>
    <Router>
    <Navbar title="Team_Unknown" About = "About Tu" mode={mode} Text={text} toggleMode={toggleMode}/> 
    <Alert alert = {alert}/>
    <div className = "container">
        <Switch>
          <Route exact path="/about">
            <About />
            </Route>
          <Route exact path="/">
            <Textforms showAlert= {showAlert} heading = "Enter the text to analyze below" mode ={mode}/>
          </Route>
        </Switch>
    </div>
    </Router>
    </>
  );
}

export default App;
