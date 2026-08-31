import type { Account } from '../App'
import AccountMenu from '../components/AccountMenu'
import gingoogSeal from '../assets/gingoog-seal.png'

type SignatoryPageProps = {
  account: Account
  onLogout: () => void
  onDashboard: () => void
  onDocumentEntry: () => void
  onTracking: () => void
  onReports?: () => void
  onUsers?: () => void
  onSettings?: () => void
}

// ── Empty data ────────────────────────────────────────────────────────────────

type DocRow = { control: string; type: string; office: string; particulars: string; status: string }

const signatoryGroups: {
  code: string
  fullName: string
  pending: DocRow[]
  completedCount: number
}[] = [
  { code: 'CA',  fullName: 'City Administrator', pending: [], completedCount: 0 },
  { code: 'CM',  fullName: 'City Mayor',          pending: [], completedCount: 0 },
  { code: 'SB',  fullName: 'Sangguniang Bayan',   pending: [], completedCount: 0 },
  { code: 'SLA', fullName: 'Other',               pending: [], completedCount: 0 },
]

const MAX_PENDING   = 1   // keep a fixed scale so bars render (but are empty)
const MAX_COMPLETED = 1

function SignatoryPage({ account, onLogout, onDashboard, onDocumentEntry, onTracking, onReports, onUsers, onSettings }: SignatoryPageProps) {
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
          <NavItem icon="✎" label="Signatory" active />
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
        <h1 className="text-xl font-bold text-white">Signatory</h1>
        <p className="mt-1 text-sm text-[#697392]">Documents currently awaiting signature</p>

        {/* ── Summary bars ── */}
        <div className="mt-6 grid gap-4 xl:grid-cols-2">
          {/* Pending per Signatory */}
          <section className="rounded-2xl border border-[#202641] bg-[#131827] p-5">
            <h2 className="mb-4 text-sm font-semibold text-[#9da6be]">Pending per Signatory</h2>
            <div className="space-y-3">
              {signatoryGroups.map((g) => (
                <div key={g.code} className="flex items-center gap-3 text-sm">
                  <span className="w-8 text-right text-[#929bb5]">{g.code}</span>
                  <div className="flex-1 rounded bg-[#1c2239]">
                    {g.pending.length > 0 && (
                      <div
                        className="h-7 rounded bg-[#6b4cf3]"
                        style={{ width: `${(g.pending.length / MAX_PENDING) * 100}%` }}
                      />
                    )}
                  </div>
                  <span className="w-4 text-right font-bold text-white">{g.pending.length}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Completed Today */}
          <section className="rounded-2xl border border-[#202641] bg-[#131827] p-5">
            <h2 className="mb-4 text-sm font-semibold text-[#9da6be]">Completed Today</h2>
            <div className="space-y-3">
              {signatoryGroups.map((g) => (
                <div key={g.code} className="flex items-center gap-3 text-sm">
                  <span className="w-8 text-right text-[#929bb5]">{g.code}</span>
                  <div className="flex-1 rounded bg-[#1c2239]">
                    {g.completedCount > 0 && (
                      <div
                        className="h-7 rounded bg-[#6b4cf3]"
                        style={{ width: `${(g.completedCount / Math.max(MAX_COMPLETED, 1)) * 100}%` }}
                      />
                    )}
                  </div>
                  <span className="w-4 text-right font-bold text-white">{g.completedCount}</span>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* ── Per-signatory document tables ── */}
        <div className="mt-4 grid gap-4 xl:grid-cols-2">
          {signatoryGroups.map((g) => (
            <section key={g.code} className="overflow-hidden rounded-2xl border border-[#202641] bg-[#131827]">
              {/* Card header */}
              <div className="flex items-center justify-between border-b border-[#202641] px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-[#7959ff]">{g.code}</span>
                  <span className="text-sm text-[#6d7591]">{g.fullName}</span>
                </div>
                <span className="text-sm font-bold text-white">{g.pending.length}</span>
              </div>

              {/* Table */}
              <div className="overflow-x-auto">
                <table className="w-full min-w-[480px] text-left text-xs">
                  <thead className="text-[#737d9b]">
                    <tr>
                      {['Control No.', 'Type', 'Office', 'Particulars', 'Status'].map((h) => (
                        <th key={h} className="px-4 py-3 font-medium">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {g.pending.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="px-4 py-6 text-center text-[#4a5270] italic">
                          No pending documents
                        </td>
                      </tr>
                    ) : (
                      g.pending.map((row) => (
                        <tr key={row.control} className="border-t border-[#202641]">
                          <td className="px-4 py-3 font-semibold text-[#7959ff]">{row.control}</td>
                          <td className="px-4 py-3 text-[#929bb5]">{row.type}</td>
                          <td className="px-4 py-3 text-[#929bb5]">{row.office}</td>
                          <td className="px-4 py-3 text-[#929bb5]">{row.particulars}</td>
                          <td className="px-4 py-3">
                            <span className="rounded-full bg-[#112e68] px-2 py-1 text-[#5b9bff]">
                              {row.status}
                            </span>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </section>
          ))}
        </div>
      </main>
    </div>
  )
}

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

export default SignatoryPage
