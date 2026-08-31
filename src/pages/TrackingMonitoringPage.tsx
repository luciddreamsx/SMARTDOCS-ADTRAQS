import type { Account } from '../App'
import AccountMenu from '../components/AccountMenu'
import gingoogSeal from '../assets/gingoog-seal.png'

type TrackingMonitoringPageProps = {
  account: Account
  onLogout: () => void
  onDashboard: () => void
  onDocumentEntry: () => void
  onSignatory: () => void
  onReports: () => void
  onUsers: () => void
  onSettings: () => void
}

// Pipeline stages in order
const STAGES = [
  { code: 'CA',  label: 'City Admin\'s Office' },
  { code: 'CTO', label: 'City Treasurer\'s Office' },
  { code: 'CBO', label: 'City Budget Office' },
  { code: 'CAO', label: 'City Accountant\'s Office' },
  { code: '✓',   label: 'Complete' },
]

// Empty — no documents yet
type TrackDoc = {
  control: string
  particulars: string
  type: string
  currentStage: number   // index into STAGES (0-based)
  stageTimestamps: (string | null)[]  // one per stage
  status: 'Received' | 'Delayed' | 'Awaiting Receipt'
  nextOffice: string
  isDelayed: boolean
}

const documents: TrackDoc[] = []

function TrackingMonitoringPage({
  account,
  onLogout,
  onDashboard,
  onDocumentEntry,
  onSignatory,
  onReports,
  onUsers,
  onSettings,
}: TrackingMonitoringPageProps) {
  const isStaff = account.role === 'Staff'
  const flaggedCount = documents.filter((d) => d.isDelayed).length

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
          <NavItem icon="≡" label="Document Entry" onClick={onDocumentEntry} />
          <NavItem icon="✎" label="Signatory" onClick={onSignatory} />
          <NavItem icon="⊕" label="Tracking Monitoring" active />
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
        {/* Page heading */}
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-xl font-bold text-white">Tracking Monitoring</h1>
            <p className="mt-1 text-sm text-[#697392]">CA → CTO → CBO → CAO → CA · Updated via QR scans</p>
          </div>
          {/* Staff badge — not View Only */}
          <span className={`rounded px-2 py-1 text-xs font-semibold ${isStaff ? 'bg-[#211b50] text-[#7959ff]' : 'bg-[#112b69] text-[#5790ff]'}`}>
            {isStaff ? 'Staff' : 'View Only'}
          </span>
        </div>

        {/* Filters row */}
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <select className="h-10 rounded-lg border border-[#2a3558] bg-[#1b223d] px-4 text-sm text-[#7d86a1] focus:outline-none focus:border-[#704cf3]">
            <option>All Offices</option>
          </select>
          <select className="h-10 rounded-lg border border-[#2a3558] bg-[#1b223d] px-4 text-sm text-[#7d86a1] focus:outline-none focus:border-[#704cf3]">
            <option>All Stages</option>
          </select>
          <span className="rounded-lg border border-[#79500a] bg-[#2c210d] px-3 py-2 text-sm text-[#eda900]">
            ⚠ {flaggedCount} flagged — delayed
          </span>
          <span className="ml-auto text-sm text-[#697392]">{documents.length} documents</span>
        </div>

        {/* Document tracker cards OR empty state */}
        {documents.length === 0 ? (
          <section className="mt-5 flex min-h-[500px] items-center justify-center rounded-2xl border border-dashed border-[#293252] bg-[#101525] p-8 text-center">
            <div>
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#1b2340] text-2xl text-[#7356f5]">+</div>
              <h2 className="text-lg font-semibold text-white">No tracking records yet</h2>
              <p className="mt-2 text-sm text-[#7e88a5]">Document tracking activity will appear here once documents are added.</p>
            </div>
          </section>
        ) : (
          <div className="mt-5 space-y-4">
            {documents.map((doc) => (
              <TrackCard key={doc.control} doc={doc} />
            ))}
          </div>
        )}
      </main>
    </div>
  )
}

/* ── Tracker card ─────────────────────────────────────────────────────────── */

function TrackCard({ doc }: { doc: TrackDoc }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#202641] bg-[#131827] p-5">
      {/* Pipeline visualization */}
      <div className="flex items-start justify-between gap-2">
        {STAGES.map((stage, i) => {
          const reached = i <= doc.currentStage
          const isActive = i === doc.currentStage
          const ts = doc.stageTimestamps[i]

          return (
            <div key={stage.code} className="flex flex-1 flex-col items-center">
              {/* Connector line + node row */}
              <div className="flex w-full items-center">
                {/* Left line */}
                {i > 0 && (
                  <div className={`h-0.5 flex-1 ${reached ? 'bg-[#22c55e]' : 'bg-[#252d48]'}`} />
                )}
                {/* Node circle */}
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold
                    ${isActive
                      ? 'bg-[#22c55e] text-white shadow-[0_0_12px_#22c55e66]'
                      : reached
                        ? 'bg-[#22c55e] text-white'
                        : 'border border-[#2b3352] bg-[#1b223d] text-[#6d7591]'
                    }`}
                >
                  {stage.code === '✓' ? '✓' : stage.code}
                </div>
                {/* Right line */}
                {i < STAGES.length - 1 && (
                  <div className={`h-0.5 flex-1 ${i < doc.currentStage ? 'bg-[#22c55e]' : 'bg-[#252d48]'}`} />
                )}
              </div>

              {/* Label + timestamp below node */}
              <div className="mt-2 text-center text-[10px] leading-tight text-[#6d7591]">
                <div>{stage.label}</div>
                {ts && <div className="mt-0.5 text-[#4a5270]">{ts}</div>}
              </div>
            </div>
          )
        })}
      </div>

      {/* Bottom info row */}
      <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-[#202641] pt-3 text-xs">
        <span className="font-semibold text-[#7959ff]">{doc.control}</span>
        <span className="text-[#929bb5]">{doc.particulars}</span>
        <span className="rounded bg-[#1b223d] px-1.5 py-0.5 text-[#7d86a1]">{doc.type}</span>
        <div className="ml-auto flex items-center gap-2">
          {doc.isDelayed && (
            <span className="text-[#eda900]">⚠ Delayed</span>
          )}
          <span className={`rounded px-2 py-0.5 font-semibold
            ${doc.status === 'Received' ? 'bg-[#0d3030] text-[#22c55e]'
              : doc.status === 'Delayed' ? 'bg-[#2c210d] text-[#eda900]'
              : 'bg-[#112b69] text-[#5790ff]'
            }`}
          >
            {doc.status}
          </span>
          <span className="text-[#5a6380]">{doc.nextOffice}</span>
          <button type="button" className="text-[#7959ff] hover:text-white">View →</button>
        </div>
      </div>
    </div>
  )
}

/* ── NavItem ──────────────────────────────────────────────────────────────── */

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

export default TrackingMonitoringPage
