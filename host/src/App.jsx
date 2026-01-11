import React, { Suspense } from 'react'
import './App.css'

const RemoteNavbar = React.lazy(() => import('remoteApp/Navbar'))

function App() {
  return (
    <div className="container">
      <Suspense fallback={<div>Loading Navbar...</div>}>
        <RemoteNavbar />
      </Suspense>
      <main className="content">
        <h1>Host Application</h1>
        <p>This content is part of the <strong>Host</strong> app.</p>
        <div className="card">
          <p>The Navbar above is being served from the <strong>Remote</strong> app!</p>
        </div>
      </main>
    </div>
  )
}

export default App
