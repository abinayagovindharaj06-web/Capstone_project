
import { useState } from 'react'
import './App.css'
import '../node_modules/bootstrap/dist/css/bootstrap.min.css'

import {
  BrowserRouter,
  Link,
  Route,
  Routes,
  Navigate
} from 'react-router-dom'

import { UserContext } from './UserContext'

import { AddSessionComponent } from './components/addsessionComponent'
import { LoginComponent } from './components/loginComponent'
import { DashbordComponent } from './components/dashbordComponent'
import { RegisterComponent } from './components/registerComponent'


function App() {

  // LOGIN STATUS
  const [token, setToken] = useState("");
  const [user, setUser] = useState("");

  const loggedIn = Boolean(token);

  // LOGOUT FUNCTION
  const handleLogout = () => {
    setToken("");
    setUser("");
  };

  return (
    <>
      <BrowserRouter>

        <UserContext.Provider
          value={{ token, setToken, user, setUser }}
        >

          <header className='bg-info text-white'>

            <h1>Welcome to the Smart Study Planner</h1>

            <nav>

              <Link className="m-2 text-white" to="/dashbord">
                Dashbord
              </Link>

              <Link className="m-2 text-white" to="/addsession">
                Add Session
              </Link>

              {/* REGISTER AND LOGIN */}

              {!loggedIn && (
                <>
                  <Link className="m-2 text-white" to="/LoginComponent">
                    Login
                  </Link>

                  <Link className="m-2 text-white" to="/register">
                    Register
                  </Link>
                </>
              )}

              {/* LOGOUT */}

              {loggedIn && (
                <button
                  className="btn btn-light m-2"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              )}

            </nav>


            <Routes>

              <Route
                path="/register"
                element={<RegisterComponent />}
              />

              <Route
                path="/LoginComponent"
                element={
                  loggedIn
                    ? <Navigate to="/dashbord" />
                    : <LoginComponent />
                }
              />


              {/* DASHBOARD - PROTECTED */}

              <Route
                path="/dashbord"
                element={
                  loggedIn
                    ? <DashbordComponent />
                    : <Navigate to="/LoginComponent" />
                }
              />


              {/* ADD SESSION - PROTECTED */}

              <Route
                path="/addsession"
                element={
                  loggedIn
                    ? <AddSessionComponent />
                    : <Navigate to="/LoginComponent" />
                }
              />


              {/* EDIT SESSION */}

              <Route
                path="/sessions/:id/edit"
                element={
                  loggedIn
                    ? <AddSessionComponent />
                    : <Navigate to="/LoginComponent" />
                }
              />


              {/* HOME */}

              <Route
                path="/"
                element={
                  <Navigate
                    to={loggedIn ? "/dashbord" : "/LoginComponent"}
                  />
                }
              />

            </Routes>

          </header>

        </UserContext.Provider>

      </BrowserRouter>
    </>
  )
}

export default App
