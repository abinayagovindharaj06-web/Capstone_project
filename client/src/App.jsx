
import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import '../node_modules/bootstrap/dist/css/bootstrap.min.css'
import {BrowserRouter, Link, Route, Routes, Navigate} from 'react-router-dom'
import { AddSessionComponent } from './components/addsessionComponent'
import { LoginComponent } from './components/loginComponent'
import { DashbordComponent } from './components/dashbordComponent'
import { RegisterComponent } from './components/registerComponent'

function App() {
  const [count, setCount] = useState(0)

  // ADDITION: Login status
  const [loggedIn, setLoggedIn] = useState(
    Boolean(localStorage.getItem("token"))
  )

  // ADDITION: Logout function
  const handleLogout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    setLoggedIn(false)
  }

  return (
    <>
       <BrowserRouter>
           <header className='bg-info text-white'>
            <h1>Welcome to the Smart Study Planner</h1>
            <nav>
              <Link className="m-2 text-white" to="/dashbord">Dashbord</Link>
              <Link className="m-2 text-white" to="/addsession">Add Session</Link>

              {/* ADDITION: Register and Login */}
              {!loggedIn && (
                <>
                  <Link className="m-2 text-white" to="/LoginComponent">Login</Link>
                  <Link className="m-2 text-white" to="/register">Register</Link>
                </>
              )}

              {/* ADDITION: Logout */}
              {loggedIn && (
                <button className="btn btn-light m-2" onClick={handleLogout}>
                  Logout
                </button>
              )}
            </nav>

            <Routes>

              <Route path="/register" element={<RegisterComponent />} />

              <Route
                path="/LoginComponent"
                element={
                  <LoginComponent
                    onLogin={() => setLoggedIn(true)}
                  />
                }
              />

              {/* Dashboard - Protected */}
              <Route
                path="/dashbord"
                element={
                  loggedIn
                    ? <DashbordComponent />
                    : <Navigate to="/LoginComponent" />
                }
              />

              {/* Add Session - Protected */}
              <Route
                path="/addsession"
                element={
                  loggedIn
                    ? <AddSessionComponent />
                    : <Navigate to="/LoginComponent" />
                }
              />

              {/* Edit Session */}
              <Route
                path="/sessions/:id/edit"
                element={
                  loggedIn
                    ? <AddSessionComponent />
                    : <Navigate to="/LoginComponent" />
                }
              />

              {/* Home */}
              <Route path="/" element={
                <Navigate to={loggedIn ? "/dashbord" : "/LoginComponent"} />
              } />

            </Routes>

           </header>
       </BrowserRouter>
    </>
  )
}

export default App
