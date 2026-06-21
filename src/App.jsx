import { useState } from 'react'
import ReactMarkdown from 'react-markdown'
import { generateProductDescription } from './api'

const styles = {
  body: {
    fontFamily: "'DM Sans', sans-serif",
    background: '#1C1917',
    minHeight: '100vh',
    color: '#E7E5E4',
    padding: '40px 20px',
  },
  app: {
    maxWidth: '600px',
    margin: '0 auto',
  },
  eyebrow: {
    fontSize: '12px',
    fontWeight: '500',
    color: '#2DD4BF',
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    marginBottom: '10px',
  },
  h1: {
    fontFamily: "'DM Serif Display', serif",
    fontSize: '32px',
    fontWeight: '400',
    color: '#FAF9F7',
    lineHeight: '1.25',
    marginBottom: '10px',
  },
  subtitle: {
    fontSize: '14px',
    color: '#78716C',
    lineHeight: '1.6',
    marginBottom: '36px',
  },
  platformRow: {
    display: 'flex',
    gap: '8px',
    marginBottom: '28px',
    flexWrap: 'wrap',
  },
  pill: {
    background: '#292524',
    border: '1px solid #3C3733',
    borderRadius: '999px',
    padding: '6px 14px',
    fontSize: '13px',
    color: '#A8A29E',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    transition: 'all 0.15s',
  },
  pillActive: {
    background: '#042F2E',
    border: '1px solid #2DD4BF',
    borderRadius: '999px',
    padding: '6px 14px',
    fontSize: '13px',
    color: '#99F6E4',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
  },
  label: {
    display: 'block',
    fontSize: '13px',
    fontWeight: '500',
    color: '#A8A29E',
    marginBottom: '8px',
  },
  input: {
    width: '100%',
    background: '#292524',
    border: '1px solid #3C3733',
    borderRadius: '10px',
    padding: '12px 16px',
    fontSize: '14px',
    color: '#FAF9F7',
    fontFamily: "'DM Sans', sans-serif",
    outline: 'none',
    marginBottom: '20px',
  },
  textarea: {
    width: '100%',
    background: '#292524',
    border: '1px solid #3C3733',
    borderRadius: '10px',
    padding: '12px 16px',
    fontSize: '14px',
    color: '#FAF9F7',
    fontFamily: "'DM Sans', sans-serif",
    outline: 'none',
    resize: 'none',
    marginBottom: '20px',
  },
  btn: {
    width: '100%',
    background: '#2DD4BF',
    border: 'none',
    borderRadius: '10px',
    padding: '13px',
    fontSize: '14px',
    fontWeight: '600',
    color: '#042F2E',
    cursor: 'pointer',
    fontFamily: "'DM Sans', sans-serif",
    marginTop: '4px',
  },
  btnDisabled: {
    width: '100%',
    background: '#115E59',
    border: 'none',
    borderRadius: '10px',
    padding: '13px',
    fontSize: '14px',
    fontWeight: '600',
    color: '#042F2E',
    cursor: 'not-allowed',
    fontFamily: "'DM Sans', sans-serif",
    marginTop: '4px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
  },
  divider: {
    height: '1px',
    background: '#292524',
    margin: '28px 0',
  },
  outputTop: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '16px',
  },
  outputLabel: {
    fontSize: '12px',
    fontWeight: '500',
    color: '#57534E',
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
  },
  copyBtn: {
    background: '#292524',
    border: '1px solid #3C3733',
    borderRadius: '6px',
    padding: '5px 12px',
    fontSize: '12px',
    color: '#A8A29E',
    cursor: 'pointer',
    fontFamily: "'DM Sans', sans-serif",
  },
  copyBtnDone: {
    background: '#042F2E',
    border: '1px solid #2DD4BF',
    borderRadius: '6px',
    padding: '5px 12px',
    fontSize: '12px',
    color: '#2DD4BF',
    cursor: 'pointer',
    fontFamily: "'DM Sans', sans-serif",
  },
  footer: {
    marginTop: '48px',
    paddingTop: '24px',
    borderTop: '1px solid #292524',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  footerName: {
    fontSize: '13px',
    color: '#57534E',
  },
  footerTag: {
    fontSize: '11px',
    color: '#3C3733',
  },
}

// Platform options — label, emoji, value
const platforms = [
  { label: 'Amazon India', value: 'amazon' },
  { label: 'Flipkart',      value: 'flipkart' },
  { label: 'Meesho',       value: 'meesho' },
  { label: 'General',       value: 'general' },
]

export default function App() {
  const [productName, setProductName] = useState('')
  const [features, setFeatures]       = useState('')
  const [platform, setPlatform]       = useState('amazon')
  const [loading, setLoading]         = useState(false)
  const [description, setDescription] = useState('')
  const [copied, setCopied]           = useState(false)

  async function handleGenerate() {
  console.log("handleGenerate called!")
  if (!productName || !features) return
  setLoading(true)
  setDescription('')

  try {
    await generateProductDescription(
      productName,
      features,
      platform,
      (chunk) => {
        setDescription(prev => prev + chunk)
      }
    )
  } catch (err) {
    setDescription('Something went wrong. Please try again.')
  }

  setLoading(false)
}

  async function handleCopy() {
    await navigator.clipboard.writeText(description)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const activePlatform = platforms.find(p => p.value === platform)

  return (
    <div style={styles.body}>
      <div style={styles.app}>

        <p style={styles.eyebrow}>AI Writing Tool</p>
        <h1 style={styles.h1}>Product descriptions<br />that convert.</h1>
        <p style={styles.subtitle}>
          Pick a platform, describe your product, get copy that sells — in seconds.
        </p>

        {/* Platform pills */}
        <div style={styles.platformRow}>
          {platforms.map(p => (
            <button
              key={p.value}
              onClick={() => setPlatform(p.value)}
              style={platform === p.value ? styles.pillActive : styles.pill}
            >
               {p.label}
            </button>
          ))}
        </div>

        {/* Product name */}
        <label style={styles.label}>Product name</label>
        <input
          style={styles.input}
          type="text"
          value={productName}
          onChange={e => setProductName(e.target.value)}
          placeholder="e.g. boAt Rockerz 450 Bluetooth Headphones"
        />

        {/* Features */}
        <label style={styles.label}>Key features</label>
        <textarea
          style={styles.textarea}
          rows={4}
          value={features}
          onChange={e => setFeatures(e.target.value)}
          placeholder="e.g. 40hr battery, Bluetooth 5.0, foldable design, USB-C charging..."
        />

        {/* Button */}
        {loading ? (
          <button style={styles.btnDisabled} disabled>
            <svg style={{ animation: 'spin 1s linear infinite', width: 16, height: 16 }}
              viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="12" cy="12" r="10" stroke="#042F2E" strokeWidth="4" strokeOpacity="0.3"/>
              <path d="M4 12a8 8 0 018-8" stroke="#042F2E" strokeWidth="4" strokeLinecap="round"/>
            </svg>
            Generating...
          </button>
        ) : (
          <button style={styles.btn} onClick={handleGenerate}>
            Generate description →
          </button>
        )}

        {/* Output */}
        {description && (
          <>
            <div style={styles.divider} />

            <div style={styles.outputTop}>
              <span style={styles.outputLabel}>
                Result — {activePlatform?.emoji} {activePlatform?.label}
              </span>
              <button
                style={copied ? styles.copyBtnDone : styles.copyBtn}
                onClick={handleCopy}
              >
                {copied ? 'Copied ✓' : 'Copy text'}
              </button>
            </div>

            {/* prose styles for ReactMarkdown */}
            <div style={{
              fontSize: '14px',
              lineHeight: '1.75',
              color: '#D6D3D1',
            }}>
              <style>{`
                .output h1, .output h2 {
                  font-family: 'DM Serif Display', serif;
                  font-size: 20px;
                  font-weight: 400;
                  color: #FAF9F7;
                  margin-bottom: 12px;
                }
                .output p { margin-bottom: 12px; }
                .output ul { list-style: none; padding: 0; margin-bottom: 12px; }
                .output li {
                  padding: 8px 0;
                  border-bottom: 1px solid #292524;
                }
                .output li:last-child { border-bottom: none; }
                .output strong { color: #FAF9F7; }
                @keyframes spin { to { transform: rotate(360deg); } }
              `}</style>
              <div className="output">
                <ReactMarkdown>{String(description).trim()}</ReactMarkdown>
              </div>
            </div>
          </>
        )}

     

      </div>
    </div>
  )
}