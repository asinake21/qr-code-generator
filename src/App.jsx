import React from 'react'
import QRGenerator from './components/QRGenerator'
import './index.css'

export default function App() {
  return (
    <div className="app-container">
      <div className="app-card">
        <header className="app-header">
          <h1 className="app-title">Create QR Codes</h1>
          <p className="app-subtitle">Paste a link or type a short message — the preview updates as you type.</p>
        </header>

        <QRGenerator />

        <div className="app-footer">
          <small>Simple, dependable QR codes — ready to use.</small>
        </div>
      </div>
    </div>
  )
}
