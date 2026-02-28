import React from 'react'
import Signup from './component/signup'
import Chatroom from './Chatroom'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Signup />} />
        <Route path="/chatroom/*" element={<Chatroom />} />
      </Routes>
    </Router>
  )
}

export default App