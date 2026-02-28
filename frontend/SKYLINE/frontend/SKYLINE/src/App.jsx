import React from 'react'
import Signup from './component/signup'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Chatroom from './Chatroom'

function App() {
  return (
    <div>
      <Router>
        <Routes>
          <Route path="/" element={<Signup />} />
          <Route path="/chatroom" element={<Chatroom />} />
        </Routes>
      </Router>
    </div>
  )
}

export default App
