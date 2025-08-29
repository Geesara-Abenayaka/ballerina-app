import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Login from './components/Auth/Login'
import Signup from './components/Auth/Signup'
import EventFinderDashboard from './components/EventFinder/DashboardNew'
import EventCreatorDashboard from './components/EventCreator/Dashboard'
import CreateEvent from './components/EventCreator/CreateEvent'
import TestDashboard from './components/TestDashboard'
import ProtectedRoute from './components/ProtectedRoute'
import './App.css'

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/test" element={<div style={{color: 'white', padding: '20px'}}>Test - App is working</div>} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/test-dashboard" element={<TestDashboard />} />
          <Route path="/test-main-dashboard" element={<EventFinderDashboard />} />
          <Route 
            path="/event-finder" 
            element={
              <ProtectedRoute requiredRole="eventfinder">
                <EventFinderDashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/event-creator" 
            element={
              <ProtectedRoute requiredRole="eventcreator">
                <EventCreatorDashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/create-event" 
            element={
              <ProtectedRoute requiredRole="eventcreator">
                <CreateEvent />
              </ProtectedRoute>
            } 
          />
        </Routes>
      </div>
    </Router>
  )
}

export default App
