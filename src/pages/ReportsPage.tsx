import type { Account } from '../App'
import AccountMenu from '../components/AccountMenu'
import gingoogSeal from '../assets/gingoog-seal.png'
import { useState, useMemo } from 'react'

type ReportsPageProps = {
  account: Account
  onLogout: () => void
  onDashboard: () => void
  onDocumentEntry: () => void
  onSignatory: () => void
  onTracking: () => void
  onUsers: () => void
  onSettings: () => void
}

// No documents yet — empty source data
type ReportRow = {
  control: string
  date: string        // ISO yyyy-mm-dd
  dateLabel: string
  type: string
  office: string
  particulars: string
  fund: string
  amount: number
  signatory: string
  chequeNo: string
  dateFwd: string
}

const ALL_RECORDS: ReportRow[] = []

const OFFICES = ['All Offices', 'CHO', 'CMO', 'CTO', 'CEO', 'PNP', 'RTC', 'CSWD']
const TYPES   = ['All Types', 'DV', 'DC', 'DF', 'JEV', 'PR', 'PO']

function ReportsPage({
  account, onLogout, onDashboard, onDocumentEntry, onSignatory, onTracking, onUsers, onSettings,
}: ReportsPageProps) {
  const today = new Date().toISOString().slice(0, 10)

  const [dateFrom,  setDateFrom]  = useState('2024-01-01')
  const [dateTo,    setDateTo]    = useState(today)
  const [office,    setOffice]    = useState('All Offices')
  const [type,      setType]      = useState('All Types')
  const [generated, setGenerated] = useState(false)

  // Filter records based on current filter values
  const filtered = useMemo(() => {
    if (!generated) return []
    return ALL_RECORDS.filter((r) => {
      if (r.date < dateFrom || r.date > dateTo) return false
      if (office !== 'All Offices' && r.office !== office) return false
      if (type   !== 'All Types'   && r.type   !== type)   return false
      return true
    })
  }, [generated, dateFrom, dateTo, office, type])

  // Chart data
  const completedCount    = filtered.length   // all are "completed" in preview
  const forSignatureCount = 0
  const totalDocs = completedCount + forSignatureCount

  const typeCounts = useMemo(() => {
    const map: Record<string, number> = {}
    filtered.forEach((r) => { map[r.type] = (map[r.type] ?? 0) + 1 })
    return map
  }, [filtered])
  const maxTypeCount = Math.max(...Object.values(typeCounts), 1)

  function handleGenerate() {
    setGenerated(true)
  }

  // Reset generated when filters change so user has to re-click Generate
  function onFilterChange(fn: () => void) {
    fn()
    setGenerated(false)
  }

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
          <NavItem icon="⊡" label="Dashboard"          onClick={onDashboard} />
          <NavItem icon="≡" label="Document Entry"     onClick={onDocumentEntry} />
          <NavItem icon="✎" label="Signatory"          onClick={onSignatory} />
          <NavItem icon="⊕" label="Tracking Monitoring" onClick={onTracking} />
          <NavItem icon="▦" label="Reports"            active />
          {account.role === 'Admin' && <NavItem icon="◉" label="User Management" onClick={onUsers} />}
          {account.role === 'Admin' && <NavItem icon="⚙" label="Settings"        onClick={onSettings} />}
        </nav>
      </aside>

      {/* Header */}
      <header className="fixed left-0 right-0 top-0 z-10 flex h-[67px] items-center justify-end border-b border-[#202641] bg-[#0b0f21]/95 px-4 md:left-64">
        <AccountMenu account={account} onLogout={onLogout} />
      </header>

      {/* Main */}
      <main className="px-4 pb-10 pt-24 md:ml-64 md:px-6">
        {/* Page heading */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-xl font-bold text-white">Reports</h1>
          <button
            type="button"
            className="rounded-lg border border-[#2b3352] bg-[#171d38] px-4 py-2 text-sm text-[#7d86a1] hover:text-white hover:border-[#704cf3] transition-colors"
          >
            ↓ Export — PDF / Excel
          </button>
        </div>

        {/* Filters panel */}
        <section className="mt-5 rounded-2xl border border-[#202641] bg-[#131827] p-5">
          <h2 className="mb-4 text-xs font-semibold tracking-widest text-[#9da6be]">FILTERS</h2>
          <div className="flex flex-wrap items-end gap-4">

            {/* Date From */}
            <label className="flex flex-col gap-1.5 text-xs text-[#8f98b1]">
              <span>Date From</span>
              <input
                type="date"
                value={dateFrom}
                onChange={(e) => onFilterChange(() => setDateFrom(e.target.value))}
                className="h-10 rounded-lg border border-[#2a3558] bg-[#1b223d] px-3 text-sm text-white focus:outline-none focus:border-[#704cf3]"
              />
            </label>

            {/* Date To */}
            <label className="flex flex-col gap-1.5 text-xs text-[#8f98b1]">
              <span>Date To</span>
              <input
                type="date"
                value={dateTo}
                onChange={(e) => onFilterChange(() => setDateTo(e.target.value))}
                className="h-10 rounded-lg border border-[#2a3558] bg-[#1b223d] px-3 text-sm text-white focus:outline-none focus:border-[#704cf3]"
              />
            </label>

            {/* Office */}
            <label className="flex flex-col gap-1.5 text-xs text-[#8f98b1]">
              <span>Office</span>
              <select
                value={office}
                onChange={(e) => onFilterChange(() => setOffice(e.target.value))}
                className="h-10 rounded-lg border border-[#2a3558] bg-[#1b223d] px-3 text-sm text-white focus:outline-none focus:border-[#704cf3]"
              >
                {OFFICES.map((o) => <option key={o}>{o}</option>)}
              </select>
            </label>

            {/* Type */}
            <label className="flex flex-col gap-1.5 text-xs text-[#8f98b1]">
              <span>Type</span>
              <select
                value={type}
                onChange={(e) => onFilterChange(() => setType(e.target.value))}
                className="h-10 rounded-lg border border-[#2a3558] bg-[#1b223d] px-3 text-sm text-white focus:outline-none focus:border-[#704cf3]"
              >
                {TYPES.map((t) => <option key={t}>{t}</option>)}
              </select>
            </label>

            {/* Generate — intentionally not functional as requested */}
            <button
              type="button"
              onClick={handleGenerate}
              className="h-10 rounded-lg bg-[#6544ed] px-5 text-sm font-semibold text-white hover:bg-[#7b5cf5] transition-colors"
            >
              ▦ Generate
            </button>

          </div>
        </section>

        {/* Charts row */}
        <div className="mt-4 grid gap-4 xl:grid-cols-2">

          {/* Status Breakdown */}
          <section className="rounded-2xl border border-[#202641] bg-[#131827] p-5">
            <h2 className="mb-4 text-sm font-semibold text-[#9da6be]">Status Breakdown</h2>
            <div className="flex min-h-[130px] items-center justify-center gap-8">
              {/* Donut */}
              <div
                className="flex h-28 w-28 shrink-0 items-center justify-center rounded-full"
                style={{
                  background: totalDocs === 0
                    ? 'conic-gradient(#252d48 0 100%)'
                    : `conic-gradient(#7650ff 0 ${completedCount / totalDocs * 100}%, #3988ff ${completedCount / totalDocs * 100}% 100%)`,
                }}
              >
                <div className="flex h-20 w-20 flex-col items-center justify-center rounded-full bg-[#131827]">
                  <strong className="text-lg text-white">{totalDocs}</strong>
                </div>
              </div>
              <div className="space-y-3 text-sm">
                <p>
                  <span className="mr-2 inline-block h-2.5 w-2.5 rounded-full bg-[#7650ff]" />
                  Completed: <b className="text-white">{completedCount}</b>
                </p>
                <p>
                  <span className="mr-2 inline-block h-2.5 w-2.5 rounded-full bg-[#3988ff]" />
                  For Signature: <b className="text-white">{forSignatureCount}</b>
                </p>
              </div>
            </div>
          </section>

          {/* By Type bar chart */}
          <section className="rounded-2xl border border-[#202641] bg-[#131827] p-5">
            <h2 className="mb-4 text-sm font-semibold text-[#9da6be]">By Type</h2>
            {Object.keys(typeCounts).length === 0 ? (
              <div className="flex min-h-[130px] items-center justify-center text-sm text-[#4a5270] italic">
                No data — generate a report first
              </div>
            ) : (
              <div className="flex h-32 items-end justify-around gap-4 border-b border-[#202641] px-3">
                {Object.entries(typeCounts).map(([t, count]) => (
                  <div key={t} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
                    <b className="text-xs text-white">{count}</b>
                    <div
                      className="w-full rounded-t bg-[#6b4cf3]"
                      style={{ height: `${(count / maxTypeCount) * 100}%` }}
                    />
                    <span className="pb-2 text-sm text-[#8b94ac]">{t}</span>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        {/* Report Preview table */}
        <section className="mt-4 overflow-hidden rounded-2xl border border-[#202641] bg-[#131827]">
          <div className="flex items-center justify-between border-b border-[#202641] px-5 py-4">
            <h2 className="text-sm font-semibold text-white">Report Preview</h2>
            <span className="text-sm text-[#697392]">{filtered.length} records</span>
          </div>

          {filtered.length === 0 ? (
            <div className="flex min-h-[300px] items-center justify-center text-center">
              <div>
                <h2 className="text-base font-semibold text-white">No report records yet</h2>
                <p className="mt-2 text-sm text-[#7e88a5]">
                  {generated
                    ? 'No documents match the selected filters.'
                    : 'Set your filters above and click Generate to preview the report.'}
                </p>
              </div>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px] text-left text-xs">
                <thead className="border-b border-[#202641] text-[#737d9b]">
                  <tr>
                    {['Control No.', 'Date', 'Type', 'Office', 'Particulars', 'Fund', 'Amount', 'Signatory', 'Cheque No.', 'Date Fwd.'].map((h) => (
                      <th key={h} className="px-4 py-3 font-medium">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((row) => (
                    <tr key={row.control} className="border-t border-[#202641]">
                      <td className="px-4 py-3 font-semibold text-[#7959ff]">{row.control}</td>
                      <td className="px-4 py-3 text-[#929bb5]">{row.dateLabel}</td>
                      <td className="px-4 py-3 font-semibold text-white">{row.type}</td>
                      <td className="px-4 py-3 text-[#929bb5]">{row.office}</td>
                      <td className="px-4 py-3 text-[#929bb5]">{row.particulars}</td>
                      <td className="px-4 py-3 text-[#929bb5]">{row.fund}</td>
                      <td className="px-4 py-3 text-white">₱{row.amount.toLocaleString()}</td>
                      <td className="px-4 py-3 text-[#929bb5]">{row.signatory}</td>
                      <td className="px-4 py-3 text-[#929bb5]">{row.chequeNo}</td>
                      <td className="px-4 py-3 text-[#929bb5]">{row.dateFwd}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  )
}

/* ── Helpers ─────────────────────────────────────────────────────────────── */

function NavItem({
  icon, label, active = false, badge, onClick,
}: {
  icon: string; label: string; active?: boolean; badge?: string; onClick?: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex w-full items-center gap-4 border-l-2 px-5 py-3 text-left ${
        active ? 'border-[#714dff] bg-[#211b50] text-[#7959ff]' : 'border-transparent text-[#aeb5cc] hover:bg-[#141a31]'
      }`}
    >
      <span className="w-3 text-center">{icon}</span>
      <span>{label}</span>
      {badge && <span className="ml-auto rounded bg-[#112b69] px-2 py-1 text-[11px] text-[#5790ff]">{badge}</span>}
    </button>
  )
}

export default ReportsPage
