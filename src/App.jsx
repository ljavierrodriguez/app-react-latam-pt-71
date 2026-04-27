import React, { useEffect, useState } from 'react'

const App = () => {

  const [email, setEmail] = useState("john.doe@gmail.com")
  const [password, setPassword] = useState("321123")

  const [currentUser, setCurrentUser] = useState(null)
  const [token, setToken] = useState(null)

  const [users, setUsers] = useState(null)

  useEffect(() => {
    checkCurrentUser()
  }, [])

  useEffect(() => {
    getUsers()
  }, [token])


  /* const checkCurrentUser = () => {
    if (sessionStorage.getItem('token')) {
      setToken(sessionStorage.getItem('token'))
      setCurrentUser(JSON.parse(localStorage.getItem('user')))
    }
  } */

  const checkCurrentUser = () => {
    if (localStorage.getItem('token')) {
      setToken(localStorage.getItem('token'))
      setCurrentUser(JSON.parse(localStorage.getItem('user')))
    }
  }

  const login = async (credenciales) => {
    try {

      const response = await fetch('http://127.0.0.1:5000/api/login', {
        method: 'POST',
        body: JSON.stringify(credenciales),
        headers: {
          'Content-Type': 'application/json'
        }
      })
        .then((response) => {
          return response.json()
        })
        .then((data) => {
          setToken(data.access_token)
          setCurrentUser(data.user)

          localStorage.setItem('token', data.access_token)
          localStorage.setItem('user', JSON.stringify(data.user))

          sessionStorage.setItem('token', data.access_token)
          sessionStorage.setItem('user', JSON.stringify(data.user))

        })


    } catch (error) {
      console.log(error.message)
    }
  }

  const logout = () => {
    setCurrentUser(null)
    setToken(null)
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    sessionStorage.removeItem('token')
    sessionStorage.removeItem('user')
  }

  const getUsers = () => {
    fetch('http://127.0.0.1:5000/api/users', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('token')}` 
      }
    })
    .then((response) => response.json())
    .then((data) => console.log(data))
  }

  return (
    <div>
      {
        !!currentUser ? (
          <>
            <h4>User: {currentUser?.email}</h4>
            <button onClick={() => logout()}>
              Logout
            </button>
          </>
        ) : (
          <button onClick={() => login({ email, password })}>
            Login
          </button>
        )
      }




    </div>
  )
}

export default App