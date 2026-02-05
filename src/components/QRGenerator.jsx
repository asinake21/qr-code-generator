import React, { useState, useRef } from 'react'
import QRCode from 'qrcode.react'

export default function QRGenerator() {
  const [text, setText] = useState('')
  const [size, setSize] = useState(256)
  const [copied, setCopied] = useState(false)
  const svgRef = useRef(null)

  const handleCopy = async () => {
    if (!text.trim()) return
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch (e) {}
  }

  const handleClear = () => setText('')

  return (
    <div className="qr-generator">
      <input
        className="qr-input"
        type="text"
        placeholder="Type a URL or short message"
        value={text}
        onChange={(e) => setText(e.target.value)}
        aria-label="Text or URL input"
      />

      <div className="input-helper">Supports links and plain text — no formatting needed.</div>

      <div className="qr-controls">
        <label className="size-control">
          QR size
          <input
            type="range"
            min="128"
            max="512"
            value={size}
            onChange={(e) => setSize(Number(e.target.value))}
          />
          <span className="size-value">{size}px</span>
        </label>

        <div className="button-row">
          <button className={`btn ${copied ? 'copied' : ''}`} onClick={handleCopy} disabled={!text.trim()}>
            {copied ? 'Copied' : 'Copy value'}
          </button>
          <button className="btn ghost" onClick={handleClear} disabled={!text.trim()}>
            Reset
          </button>
        </div>
      </div>

      {text.trim() !== '' && (
        <div className="qr-code" ref={svgRef}>
          <QRCode value={text} size={size} includeMargin={true} renderAs="svg" />
        </div>
      )}
    </div>
  )
}

