import type { Account } from '../App'
import AccountMenu from '../components/AccountMenu'
import gingoogSeal from '../assets/gingoog-seal.png'
import { useState, useEffect } from 'react'

type DocumentEntryPageProps = {
  account: Account
  onLogout: () => void
  onDashboard: () => void
  onSignatory: () => void
  onTracking?: () => void
  onReports?: () => void
  onUsers?: () => void
  onSettings?: () => void
}

const DOC_TYPES = ['DV', 'DC', 'DF', 'JEV', 'PR', 'PO']
const OFFICES = ['CHO', 'CMO', 'CTO', 'CEO', 'PNP', 'RTC', 'CSWD', 'DILG', 'BFP', 'COMELEC']
const FUNDS = ['General Fund', 'Special Education Fund', 'Trust Fund']
const SIGNATORIES = ['CA', 'CM', 'SB', 'SLA']

type FormState = {
  type: string
  office: string
  payroll: string
  particulars: string
  fund: string
  amount: string
  signature: string
}

const emptyForm = (): FormState => ({
  type: 'DV',
  office: '',
  payroll: '',
  particulars: '',
  fund: '',
  amount: '0.00',
  signature: '',
})

function formatDateTime(date: Date) {
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).replace(',', '') + ', ' + date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })
}

function generateControlNumber(count: number) {
  return String(count + 1).padStart(7, '0')
}

function DocumentEntryPage({ account, onLogout, onDashboard, onSignatory, onTracking, onReports, onUsers, onSettings }: DocumentEntryPageProps) {
  const [modalOpen, setModalOpen] = useState(false)
  const [form, setForm] = useState<FormState>(emptyForm())
  const [now, setNow] = useState(new Date())
  const [docCount] = useState(35) // starting control number base

  // Keep the auto datetime ticking while modal is open
  useEffect(() => {
    if (!modalOpen) return
    const timer = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(timer)
  }, [modalOpen])

  function openModal() {
    setNow(new Date())
    setForm(emptyForm())
    setModalOpen(true)
  }

  function closeModal() {
    setModalOpen(false)
  }

  function handleSave() {
    // TODO: persist document
    closeModal()
  }

  function handleSaveAndAddNew() {
    // TODO: persist document
    setForm(emptyForm())
    setNow(new Date())
  }

  function set(field: keyof FormState, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const dateTimeStr = formatDateTime(now)
  const controlNo = generateControlNumber(docCount)

  return (
    <div className="min-h-screen bg-[#080b19] text-[#d8dbea]">
      {/* Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-64 border-r border-[#202641] bg-[#0b0f21] md:block">
        <div className="flex h-[67px] items-center gap-3 border-b border-[#202641] px-4">
          <a href="https://gingoog.gov.ph/city-profile/" target="_blank" rel="noopener noreferrer" className="flex-shrink-0">
            <img src={gingoogSeal} alt="Gingoog City seal" className="h-10 w-10 rounded-full hover:opacity-80 transition-opacity" />
          </a>
          <span className="text-sm font-bold text-white">SMART DOCS</span>
          <span className="ml-auto text-[#6d7591]">◀</span>
        </div>
        <div className="border-b border-[#202641] px-4 py-3 text-sm text-[#8d96b5]">
          Role: <span className="text-[#7354ff]">{account.role}</span>
        </div>
        <nav className="mt-2 space-y-1 text-sm">
          <NavItem icon="⊡" label="Dashboard" onClick={onDashboard} />
          <NavItem icon="≡" label="Document Entry" active />
          <NavItem icon="✎" label="Signatory" onClick={onSignatory} />
          <NavItem icon="⊕" label="Tracking Monitoring" onClick={onTracking} />
          <NavItem icon="▦" label="Reports" onClick={onReports} />
          {account.role === 'Admin' && <NavItem icon="◉" label="User Management" onClick={onUsers} />}
          {account.role === 'Admin' && <NavItem icon="⚙" label="Settings" onClick={onSettings} />}
        </nav>
      </aside>

      {/* Header */}
      <header className="fixed left-0 right-0 top-0 z-10 flex h-[67px] items-center justify-end border-b border-[#202641] bg-[#0b0f21]/95 px-4 md:left-64">
        <AccountMenu account={account} onLogout={onLogout} />
      </header>

      {/* Main */}
      <main className="px-4 pb-10 pt-24 md:ml-64 md:px-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-xl font-bold text-white">Document Entry</h1>
          {account.role === 'Staff' && (
            <button
              type="button"
              onClick={openModal}
              className="rounded-lg bg-[#704cf3] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#805fff]"
            >
              + New Document
            </button>
          )}
        </div>

        <div className="flex flex-col gap-3 rounded-2xl border border-[#202641] bg-[#131827] p-4 sm:flex-row">
          <input placeholder="⌕  Search..." className="h-10 flex-1 rounded-lg border border-[#2a3558] bg-[#1b223d] px-3 text-sm text-white placeholder:text-[#7d86a1] focus:outline-none focus:border-[#704cf3]" />
          <select className="h-10 rounded-lg border border-[#2a3558] bg-[#1b223d] px-3 text-sm text-[#7d86a1] focus:outline-none focus:border-[#704cf3]"><option>All Offices</option></select>
          <select className="h-10 rounded-lg border border-[#2a3558] bg-[#1b223d] px-3 text-sm text-[#7d86a1] focus:outline-none focus:border-[#704cf3]"><option>All Types</option></select>
          <select className="h-10 rounded-lg border border-[#2a3558] bg-[#1b223d] px-3 text-sm text-[#7d86a1] focus:outline-none focus:border-[#704cf3]"><option>All Status</option></select>
        </div>

        <section className="mt-4 flex min-h-[420px] items-center justify-center rounded-2xl border border-dashed border-[#293252] bg-[#101525] p-8 text-center">
          <div>
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#1b2340] text-2xl text-[#7356f5]">+</div>
            <h2 className="text-lg font-semibold text-white">No document entries yet</h2>
            <p className="mt-2 text-sm text-[#7e88a5]">Document entries will appear here once they are added.</p>
          </div>
        </section>
      </main>

      {/* ── Add New Document Modal ── */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4"
          onClick={(e) => { if (e.target === e.currentTarget) closeModal() }}
        >
          <div className="w-full max-w-2xl rounded-2xl border border-[#2b3352] bg-[#131827] p-6 shadow-2xl">
            {/* Modal header */}
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-base font-bold text-white">+ Add New Document</h2>
              <button
                type="button"
                onClick={closeModal}
                className="text-[#6d7591] hover:text-white text-lg leading-none"
                aria-label="Close"
              >
                ✕
              </button>
            </div>

            {/* Form grid */}
            <div className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">

              {/* Control Number */}
              <div>
                <label className="mb-1.5 block text-sm text-[#9da6be]">Control Number <span className="text-[#5a6380]">(auto)</span></label>
                <input
                  readOnly
                  value={controlNo}
                  className="h-11 w-full rounded-xl border border-[#2a3558] bg-[#1b223d] px-4 text-sm text-[#6d7591] cursor-default focus:outline-none"
                />
              </div>

              {/* Date & Time */}
              <div>
                <label className="mb-1.5 block text-sm text-[#9da6be]">Date &amp; Time <span className="text-[#5a6380]">(auto)</span></label>
                <input
                  readOnly
                  value={dateTimeStr}
                  className="h-11 w-full rounded-xl border border-[#2a3558] bg-[#1b223d] px-4 text-sm text-[#6d7591] cursor-default focus:outline-none"
                />
              </div>

              {/* Type */}
              <div>
                <label className="mb-1.5 block text-sm text-[#9da6be]">Type</label>
                <div className="relative">
                  <select
                    value={form.type}
                    onChange={(e) => set('type', e.target.value)}
                    className="h-11 w-full appearance-none rounded-xl border border-[#2a3558] bg-[#1b223d] px-4 pr-10 text-sm text-white focus:outline-none focus:border-[#704cf3]"
                  >
                    {DOC_TYPES.map((t) => <option key={t}>{t}</option>)}
                  </select>
                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#6d7591]">⌄</span>
                </div>
              </div>

              {/* Office */}
              <div>
                <label className="mb-1.5 block text-sm text-[#9da6be]">Office</label>
                <div className="relative">
                  <select
                    value={form.office}
                    onChange={(e) => set('office', e.target.value)}
                    className="h-11 w-full appearance-none rounded-xl border border-[#2a3558] bg-[#1b223d] px-4 pr-10 text-sm text-white focus:outline-none focus:border-[#704cf3]"
                  >
                    <option value="">Select...</option>
                    {OFFICES.map((o) => <option key={o}>{o}</option>)}
                  </select>
                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#6d7591]">⌄</span>
                </div>
              </div>

              {/* Payroll / Voucher */}
              <div>
                <label className="mb-1.5 block text-sm text-[#9da6be]">Payroll / Voucher</label>
                <input
                  type="text"
                  value={form.payroll}
                  onChange={(e) => set('payroll', e.target.value)}
                  placeholder="Enter payroll or voucher reference"
                  className="h-11 w-full rounded-xl border border-[#2a3558] bg-[#1b223d] px-4 text-sm text-white placeholder:text-[#4a5270] focus:outline-none focus:border-[#704cf3]"
                />
              </div>

              {/* Particular / Details */}
              <div>
                <label className="mb-1.5 block text-sm text-[#9da6be]">Particular / Details</label>
                <input
                  type="text"
                  value={form.particulars}
                  onChange={(e) => set('particulars', e.target.value)}
                  placeholder="Enter particulars or details"
                  className="h-11 w-full rounded-xl border border-[#2a3558] bg-[#1b223d] px-4 text-sm text-white placeholder:text-[#4a5270] focus:outline-none focus:border-[#704cf3]"
                />
              </div>

              {/* Fund */}
              <div>
                <label className="mb-1.5 block text-sm text-[#9da6be]">Fund</label>
                <div className="relative">
                  <select
                    value={form.fund}
                    onChange={(e) => set('fund', e.target.value)}
                    className="h-11 w-full appearance-none rounded-xl border border-[#2a3558] bg-[#1b223d] px-4 pr-10 text-sm text-white focus:outline-none focus:border-[#704cf3]"
                  >
                    <option value="">Select...</option>
                    {FUNDS.map((f) => <option key={f}>{f}</option>)}
                  </select>
                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#6d7591]">⌄</span>
                </div>
              </div>

              {/* Amount */}
              <div>
                <label className="mb-1.5 block text-sm text-[#9da6be]">Amount</label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={form.amount}
                  onChange={(e) => set('amount', e.target.value)}
                  className="h-11 w-full rounded-xl border border-[#2a3558] bg-[#1b223d] px-4 text-sm text-white placeholder:text-[#4a5270] focus:outline-none focus:border-[#704cf3]"
                />
              </div>

              {/* Signature */}
              <div>
                <label className="mb-1.5 block text-sm text-[#9da6be]">Signature</label>
                <div className="relative">
                  <select
                    value={form.signature}
                    onChange={(e) => set('signature', e.target.value)}
                    className="h-11 w-full appearance-none rounded-xl border border-[#2a3558] bg-[#1b223d] px-4 pr-10 text-sm text-white focus:outline-none focus:border-[#704cf3]"
                  >
                    <option value="">Select...</option>
                    {SIGNATORIES.map((s) => <option key={s}>{s}</option>)}
                  </select>
                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#6d7591]">⌄</span>
                </div>
              </div>

              {/* Date Forwarded */}
              <div>
                <label className="mb-1.5 block text-sm text-[#9da6be]">Date Forwarded <span className="text-[#5a6380]">(auto)</span></label>
                <input
                  readOnly
                  value={dateTimeStr}
                  className="h-11 w-full rounded-xl border border-[#2a3558] bg-[#1b223d] px-4 text-sm text-[#6d7591] cursor-default focus:outline-none"
                />
              </div>

            </div>

            {/* Footer buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleSave}
                className="rounded-xl bg-[#704cf3] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#805fff]"
              >
                Save
              </button>
              <button
                type="button"
                onClick={handleSaveAndAddNew}
                className="rounded-xl border border-[#2b3352] bg-[#1b223d] px-6 py-2.5 text-sm font-semibold text-[#6d7591] hover:text-white hover:border-[#704cf3]"
              >
                Save &amp; Add New
              </button>
              <button
                type="button"
                onClick={closeModal}
                className="rounded-xl border border-[#2b3352] bg-[#1e2438] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#252d48]"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function NavItem({ icon, label, active = false, badge, onClick }: { icon: string; label: string; active?: boolean; badge?: string; onClick?: () => void }) {
  return (
    <button type="button" onClick={onClick} className={`flex w-full items-center gap-4 border-l-2 px-5 py-3 text-left ${active ? 'border-[#714dff] bg-[#211b50] text-[#7959ff]' : 'border-transparent text-[#aeb5cc] hover:bg-[#141a31]'}`}>
      <span className="w-3 text-center">{icon}</span>
      <span>{label}</span>
      {badge && <span className="ml-auto rounded bg-[#112b69] px-2 py-1 text-[11px] text-[#5790ff]">{badge}</span>}
    </button>
  )
}

export default DocumentEntryPage
