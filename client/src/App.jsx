import './App.css';
import React, { useState, useEffect } from 'react';
import { useRoutes } from 'react-router-dom'
import Gifts from './pages/Gifts'
import GiftDetails from './pages/GiftDetails'
import PageNotFound from './pages/PageNotFound'
import { Link } from 'react-router-dom'

const App = () => {
  
  const [popup, setPopups] = useState([]);


  useEffect(() => {
    const fetchPopup = async () => {
      const response = await fetch('http://localhost:3001/popups')
      const data = await response.json()
      setPopups(data)
    }
    fetchPopup()
    console.log(popup)
  }, []);


  // Sets up routes
  let element = useRoutes([
    {
      path: "/",
      element:<Gifts data={popup}/>
    },
    {
      path:"/gift/:id",
      element: <GiftDetails data={popup} />
    },
    {
      path:"/*",
      element: <PageNotFound />
    }
  ]);

  
  return ( 

    <div className="App">

      <header>
        <div className="header-container">
          <div className="header-left">
            <h1>Pop Ups in NYC</h1>
            
          </div>
          <div className="header-left">
            <h2>Pop Ups from PopUpGirlsNYC (I work with them 🙂)</h2>
          </div>
          <div className="header-right">
            <Link to="/"><button className="homeBtn">Home</button></Link>
          </div>
        </div>
      </header>

        {element}
        
    </div>

  );
}

export default App;