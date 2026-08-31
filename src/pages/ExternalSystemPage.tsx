import { useState } from 'react'
import gingoogSeal from '../assets/gingoog-seal.png'

type Props = { onBack: () => void; office: string; accent: 'blue' | 'orange' | 'green' | 'purple'; readOnly?: boolean }

function ExternalSystemPage({ onBack, office, accent, readOnly = false }: Props) {
  const [controlNumber, setControlNumber] = useState('')
  const [message, setMessage] = useState('')
  const isOrange = accent === 'orange'
  const buttonColor = isOrange ? '#f59e0b' : accent === 'green' ? '#10b981' : accent === 'purple' ? '#6b4cf3' : '#3d85ef'

  function searchDocument(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setMessage(controlNumber.trim() ? `No document found for control number ${controlNumber.trim()}.` : 'Enter a control number to search.')
  }

  return <div className="external-system-page min-h-screen">
    <header className="relative flex h-[64px] items-center justify-center bg-[#050812] px-8"><button type="button" onClick={onBack} className="absolute left-8 text-xl font-semibold text-white hover:text-[#9aa4bd]">← Back</button><div className="flex items-center gap-3"><a href="https://gingoog.gov.ph/city-profile/" target="_blank" rel="noopener noreferrer"><img src={gingoogSeal} alt="Gingoog City official seal" className="h-11 w-11 rounded-full object-contain hover:opacity-80 transition-opacity" /></a><div><h1 className="text-[22px] font-bold leading-6 text-white">{readOnly ? 'PROCESSORS VIEW (VIEWING ONLY)' : 'Document Tracking'}</h1><p className="text-[19px] leading-6" style={{ color: readOnly ? '#6f7d9b' : buttonColor }}>{readOnly ? 'Document Status Lookup' : office}</p></div></div></header>
    <main className="flex w-full justify-center px-4 pt-[30px]"><div className="w-full max-w-[644px]">{readOnly && <div className="mb-5 rounded-xl border border-[#b9cff7] bg-[#e1ebff] px-5 py-4 text-base text-[#4c8dff]">ⓘ Read-only view — no actions available</div>}<button type="button" disabled={readOnly} className="flex h-[153px] w-full flex-col items-center justify-center gap-5 rounded-[28px] text-lg font-bold text-white shadow-[0_18px_35px_rgba(107,76,243,0.25)] disabled:cursor-not-allowed disabled:opacity-100" style={{ backgroundColor: buttonColor }}>📷<span>Scan QR Code</span></button><p className="my-7 text-center text-base">— or enter Control Number manually —</p><form onSubmit={searchDocument} className="flex gap-3"><input disabled={readOnly} value={controlNumber} onChange={(event) => setControlNumber(event.target.value)} placeholder={readOnly ? 'Enter control number...' : 'e.g. 0000001'} className="h-[61px] min-w-0 flex-1 rounded-2xl border border-[#d9deeb] bg-white px-6 text-lg text-[#53617f] outline-none placeholder:text-[#9ba6bd] focus:border-[#3985f3]" /><button type="submit" disabled={readOnly} className="h-[61px] w-[116px] rounded-2xl text-lg font-bold text-white disabled:cursor-not-allowed disabled:opacity-100" style={{ backgroundColor: buttonColor }}>Search</button></form>{message && <p className="mt-5 rounded-xl bg-white px-4 py-3 text-center text-sm text-[#667392] shadow-sm">{message}</p>}</div></main>
  </div>
}

export default ExternalSystemPage