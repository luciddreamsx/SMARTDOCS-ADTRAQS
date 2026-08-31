import type { Account } from '../App'
import { useEffect, useState } from 'react'
import gingoogSeal from '../assets/gingoog-seal.png'

type DashboardPageProps = { account: Account; onLogout: () => void; onDocumentEntry: () => void; onSignatory: () => void; onTracking: () => void; onReports: () => void; onUsers: () => void; onSettings: () => void; onProfile: () => void }
type Row = [string, string, string, string, string, string]

const signatureRows: Row[] = [
  ['#0000001', 'DV', 'CHO', 'CA', '2024-01-15 08:30', 'For Signature'],
  ['#0000003', 'DF', 'PNP', 'SB', '2024-01-15 09:15', 'For Signature'],
  ['#0000005', 'DC', 'CEO', 'CM', '2024-01-15 10:30', 'For Signature'],
  ['#0000006', 'DF', 'RTC', 'SB', '2024-01-15 11:00', 'For Signature'],
]
const completedRows: Row[] = [
  ['#0000002', 'DC', 'CMO', 'CM', '2024-01-15 09:00', 'Completed'],
  ['#0000004', 'DV', 'CTO', 'CA', '2024-01-15 10:00', 'Completed'],
  ['#0000007', 'DV', 'CSWD', 'CA', '2024-01-15 11:30', 'Completed'],
  ['#0000009', 'DV', 'CMO', 'CM', '2024-01-15 13:30', 'Completed'],
]

function DashboardPage({ account, onLogout, onDocumentEntry, onSignatory, onTracking, onReports, onUsers, onSettings, onProfile }: DashboardPageProps) {
  const isAdmin = account.role === 'Admin'
  const [profileOpen, setProfileOpen] = useState(false)
  const [currentDate, setCurrentDate] = useState(new Date())

  useEffect(() => {
    const timer = window.setInterval(() => setCurrentDate(new Date()), 1000)
    return () => window.clearInterval(timer)
  }, [])

  const dateLabel = currentDate.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
  const timeLabel = currentDate.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    second: '2-digit',
  })

  return (
    <div className="min-h-screen bg-[#080b19] text-[#d8dbea]">
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-64 border-r border-[#202641] bg-[#0b0f21] md:block">
        <div className="flex h-[67px] items-center gap-3 border-b border-[#202641] px-4">
          <a href="https://gingoog.gov.ph/city-profile/" target="_blank" rel="noopener noreferrer" className="flex-shrink-0">
            <img src={gingoogSeal} alt="Gingoog City seal" className="h-10 w-10 rounded-full object-contain hover:opacity-80 transition-opacity" />
          </a>
          <span className="text-sm font-bold text-white">SMART DOCS</span><span className="ml-auto text-[#6d7591]">◀</span>
        </div>
        <div className="border-b border-[#202641] px-4 py-3 text-sm text-[#8d96b5]">Role: <span className="text-[#7354ff]">{account.role}</span></div>
        <nav className="mt-2 space-y-1 text-sm">
          <NavItem icon="⊡" label="Dashboard" active />
          <NavItem icon="≡" label="Document Entry" onClick={onDocumentEntry} />
          <NavItem icon="✎" label="Signatory" onClick={onSignatory} />
          <NavItem icon="⊕" label="Tracking Monitoring" onClick={onTracking} />
          <NavItem icon="▦" label="Reports" onClick={onReports} />
          {isAdmin && <NavItem icon="◉" label="User Management" onClick={onUsers} />}
          {isAdmin && <NavItem icon="⚙" label="Settings" onClick={onSettings} />}
        </nav>
      </aside>
      <header className="fixed left-0 right-0 top-0 z-10 flex h-[67px] items-center justify-end border-b border-[#202641] bg-[#0b0f21]/95 px-4 md:left-64">
        <div className="relative">
          <button
            type="button"
            aria-expanded={profileOpen}
            onClick={() => setProfileOpen((isOpen) => !isOpen)}
            className="flex items-center gap-3 rounded-xl border border-[#2b3352] bg-[#171d38] px-3 py-2 text-left hover:bg-[#202746]"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#5b42e8] font-bold text-white">{account.fullName.charAt(0).toUpperCase()}</span>
            <span className="hidden text-xs sm:block"><strong className="block text-white">{account.fullName}</strong><span className="text-[#7984a8]">{isAdmin ? account.position : 'Staff'}</span></span><span className="text-[#697394]">⌄</span>
          </button>

          {profileOpen && (
            <div className="absolute right-0 top-[calc(100%+10px)] w-[320px] overflow-hidden rounded-2xl border border-[#2b3352] bg-[#131827] shadow-2xl">
              <div className="flex items-center gap-4 px-5 py-5">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#5b42e8] text-xl font-bold text-white">{account.fullName.charAt(0).toUpperCase()}</span>
                <div className="min-w-0"><h2 className="truncate text-lg font-bold text-white">{account.fullName}</h2><p className="truncate text-sm text-[#7f89a8]">{account.email}</p></div>
              </div>
              <div className="mx-5 mb-5 flex items-center justify-between rounded-xl bg-[#1b223d] px-4 py-3 text-sm"><span className="text-[#7b85a3]">Role</span><strong className="text-[#7b55ff]">{isAdmin ? 'Administrator' : 'Staff'}</strong></div>
              <div className="border-t border-[#252d48] px-4 py-3"><button type="button" onClick={onProfile} className="w-full rounded-lg px-2 py-2 text-left text-sm text-[#b5bdd1] hover:bg-[#1b223d]">◉ View Profile</button></div>
              <div className="border-t border-[#252d48] px-4 py-3"><button type="button" onClick={onLogout} className="w-full rounded-lg px-2 py-2 text-left text-sm text-red-400 hover:bg-[#2a1b2b]">◉ Logout</button></div>
            </div>
          )}
        </div>
      </header>
      <main className="px-4 pb-10 pt-24 md:ml-64 md:px-6">
        <div className="mb-5 flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold text-white">Dashboard</h1>
            <p className="mt-1 text-sm text-[#697392]">
              Today · {dateLabel}{isAdmin ? ` · ${timeLabel}` : ''}
            </p>
          </div>
          {!isAdmin && (
            <button
              type="button"
              onClick={onDocumentEntry}
              className="rounded-lg bg-[#704cf3] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#805fff]"
            >
              + Add New Document
            </button>
          )}
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <Metric icon="D" value="10" label="Daily Entries" detail="Today" color="blue" />
          <Metric icon="W" value="21" label="Weekly Entries" detail="This Week" color="purple" />
          <Metric icon="M" value="28" label="Monthly Entries" detail="January 2024" color="green" />
          <Metric icon="Y" value="28" label="Yearly Entries" detail="Year 2024" color="gold" />
        </div>
        <div className="mt-4 grid gap-4 xl:grid-cols-[1.15fr_1.15fr_1fr]">
          <StatusPanel />
          <SignatoryPanel />
          <TypePanel />
        </div>
        <div className="mt-4 grid gap-4 xl:grid-cols-2">
          <DocumentTable title="For Signature (Today)" rows={signatureRows} />
          <DocumentTable title="Recently Completed (Today)" rows={completedRows} showPagination />
        </div>
      </main>
    </div>
  )
}

function NavItem({ icon, label, active = false, badge, onClick }: { icon: string; label: string; active?: boolean; badge?: string; onClick?: () => void }) {
  return <button type="button" onClick={onClick} className={`flex w-full items-center gap-4 border-l-2 px-5 py-3 text-left ${active ? 'border-[#714dff] bg-[#211b50] text-[#7959ff]' : 'border-transparent text-[#aeb5cc] hover:bg-[#141a31]'}`}><span className="w-3 text-center">{icon}</span><span>{label}</span>{badge && <span className="ml-auto rounded bg-[#112b69] px-2 py-1 text-[11px] text-[#5790ff]">{badge}</span>}</button>
}
function Metric({ icon, value, label, detail, color }: { icon: string; value: string; label: string; detail: string; color: string }) {
  const colors: Record<string, string> = { blue: 'bg-[#142444] text-[#4c8aff]', purple: 'bg-[#211b51] text-[#7757ff]', green: 'bg-[#0d3030] text-[#16c59d]', gold: 'bg-[#312a1d] text-[#eda900]' }
  return <div className="flex items-center gap-4 rounded-2xl border border-[#202641] bg-[#131827] p-5"><span className={`flex h-12 w-12 items-center justify-center rounded-2xl text-xl font-bold ${colors[color]}`}>{icon}</span><div><strong className="text-2xl text-white">{value}</strong><p className="text-sm text-[#78819d]">{label}</p><span className={`text-sm ${colors[color].split(' ')[1]}`}>{detail}</span></div></div>
}
function Panel({ title, children }: { title: string; children: React.ReactNode }) { return <section className="rounded-2xl border border-[#202641] bg-[#131827] p-5"><h2 className="mb-4 text-sm font-semibold text-[#9da6be]">{title}</h2>{children}</section> }
function StatusPanel() { return <Panel title="Status Breakdown (Today)"><div className="flex items-center justify-center gap-6"><div className="flex h-32 w-32 items-center justify-center rounded-full" style={{ background: 'conic-gradient(#7650ff 0 40%, #3988ff 40% 100%)' }}><div className="flex h-20 w-20 flex-col items-center justify-center rounded-full bg-[#131827]"><strong className="text-xl text-white">10</strong><span className="text-xs text-[#737c99]">docs</span></div></div><div className="space-y-3 text-sm"><p><span className="mr-2 inline-block h-2.5 w-2.5 rounded-full bg-[#7650ff]" />Completed <b className="ml-8 text-white">4</b></p><p><span className="mr-2 inline-block h-2.5 w-2.5 rounded-full bg-[#3988ff]" />For Signature <b className="ml-5 text-white">6</b></p></div></div></Panel> }
function SignatoryPanel() { return <Panel title="By Signatory"><div className="space-y-3 text-sm">{[['CA', '12'], ['CM', '10'], ['SB', '10'], ['SLA', '3']].map(([name, value]) => <div className="flex items-center gap-2" key={name}><span className="w-7 text-[#929bb5]">{name}</span><div className="h-7 flex-1 rounded-r bg-[#6b4cf3]" style={{ maxWidth: `${Number(value) / 12 * 100}%` }} /><b className="text-white">{value}</b></div>)}</div></Panel> }
function TypePanel() { return <Panel title="By Type"><div className="flex h-32 items-end justify-around gap-4 border-b border-[#202641] px-3">{[['DV', '14'], ['DC', '11'], ['DF', '10']].map(([name, value]) => <div className="flex h-full flex-1 flex-col items-center justify-end gap-1" key={name}><b className="text-xs text-white">{value}</b><div className="w-full rounded-t bg-[#6b4cf3]" style={{ height: `${Number(value) / 16 * 100}%` }} /><span className="pb-2 text-sm text-[#8b94ac]">{name}</span></div>)}</div></Panel> }
function DocumentTable({ title, rows, showPagination = false }: { title: string; rows: Row[]; showPagination?: boolean }) {
  return (
    <section className="overflow-hidden rounded-2xl border border-[#202641] bg-[#131827]">
      <div className="flex items-center justify-between border-b border-[#202641] px-4 py-4">
        <h2 className="text-sm font-semibold text-white">{title}</h2>
        <button type="button" className="text-sm text-[#7857ff]">View All →</button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[620px] text-left text-xs">
          <thead className="text-[#737d9b]">
            <tr>{['Control No.', 'Type', 'Office', 'Signature', 'Forwarded', 'Status'].map((heading) => <th className="px-3 py-3 font-medium" key={heading}>{heading}</th>)}</tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr className="border-t border-[#202641]" key={row[0]}>
                {row.map((cell, index) => (
                  <td className={`px-3 py-3 ${index === 0 ? 'font-semibold text-[#7959ff]' : index === 5 ? '' : 'text-[#929bb5]'}`} key={`${row[0]}-${index}`}>
                    {index === 5 ? (
                      <span className={`rounded-full px-2 py-1 ${cell === 'Completed' ? 'bg-[#211b50] text-[#9a7bff]' : 'bg-[#112e68] text-[#5b9bff]'}`}>
                        {cell}
                      </span>
                    ) : cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {showPagination && (
        <div className="flex items-center justify-end gap-1 border-t border-[#202641] px-4 py-3">
          <button type="button" disabled className="rounded px-2 py-1 text-xs text-[#5a6380]">‹</button>
          <button type="button" className="rounded bg-[#704cf3] px-2.5 py-1 text-xs font-semibold text-white">1</button>
          <button type="button" disabled className="rounded px-2 py-1 text-xs text-[#5a6380]">›</button>
        </div>
      )}
    </section>
  )
}

export default DashboardPage
