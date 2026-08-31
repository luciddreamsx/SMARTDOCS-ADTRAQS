import type { Account } from '../App'
import AccountMenu from '../components/AccountMenu'
import gingoogSeal from '../assets/gingoog-seal.png'

type ProfilePageProps = { account: Account; onLogout: () => void; onDashboard: () => void }

function ProfilePage({ account, onLogout, onDashboard }: ProfilePageProps) {
  const displayRole = account.role === 'Admin' ? 'Administrator' : 'Staff'
  return <div className="min-h-screen bg-[#080b19] text-[#d8dbea]">
    <aside className="fixed inset-y-0 left-0 z-20 hidden w-64 border-r border-[#202641] bg-[#0b0f21] md:block"><div className="flex h-[67px] items-center gap-3 border-b border-[#202641] px-4"><a href="https://gingoog.gov.ph/city-profile/" target="_blank" rel="noopener noreferrer" className="flex-shrink-0"><img src={gingoogSeal} alt="Gingoog City seal" className="h-10 w-10 rounded-full object-contain hover:opacity-80 transition-opacity" /></a><span className="text-sm font-bold text-white">SMART DOCS</span><span className="ml-auto text-[#6d7591]">◀</span></div><div className="border-b border-[#202641] px-4 py-3 text-sm text-[#8d96b5]">Role: <span className="text-[#7354ff]">{account.role}</span></div><nav className="mt-2 space-y-1 text-sm"><NavItem icon="≡" label="Dashboard" onClick={onDashboard} /><NavItem icon="≡" label="Document Entry" /><NavItem icon="✎" label="Signatory" /><NavItem icon="⊕" label="Tracking Monitoring" /><NavItem icon="▦" label="Reports" /><NavItem icon="◉" label="User Management" /><NavItem icon="⚙" label="Settings" /></nav></aside>
    <header className="fixed left-0 right-0 top-0 z-10 flex h-[67px] items-center justify-end border-b border-[#202641] bg-[#0b0f21]/95 px-4 md:left-64"><AccountMenu account={account} onLogout={onLogout} /></header>
    <main className="px-4 pb-10 pt-24 md:ml-64 md:px-6"><h1 className="text-xl font-bold text-white">Profile</h1><section className="mt-6 w-full max-w-[545px] rounded-2xl border border-[#202641] bg-[#131827] p-7"><div className="flex items-center gap-5"><span className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-[#5b42e8] text-3xl font-bold text-white">{account.fullName.charAt(0).toUpperCase()}</span><div><h2 className="text-lg font-bold text-white">{account.fullName}</h2><p className="mt-1 text-sm text-[#8190b0]">{displayRole}</p><p className="mt-1 text-sm text-[#8190b0]">{account.email}</p></div></div><div className="my-6 border-t border-[#252d48]" /><div className="grid gap-4 sm:grid-cols-2"><ProfileField label="Full Name" value={account.fullName} /><ProfileField label="Username" value={account.username ?? account.email} /><ProfileField label="Email" value={account.email} /><ProfileField label="Role" value={account.role} /></div><div className="mt-7 flex gap-4"><button type="button" disabled className="rounded-lg bg-[#704cf3] px-5 py-3 text-sm font-semibold text-white opacity-60">✎ Edit Profile</button><button type="button" onClick={onLogout} className="rounded-lg border border-red-900 px-5 py-3 text-sm font-semibold text-red-400 hover:bg-[#2a1b2b]">◉ Logout</button></div></section></main>
  </div>
}

function NavItem({ icon, label, onClick }: { icon: string; label: string; onClick?: () => void }) { return <button type="button" onClick={onClick} className="flex w-full items-center gap-4 border-l-2 border-transparent px-5 py-3 text-left text-[#aeb5cc] hover:bg-[#141a31]"><span className="w-3 text-center">{icon}</span><span>{label}</span></button> }
function ProfileField({ label, value }: { label: string; value: string }) { return <label className="flex flex-col gap-1.5 text-sm"><span className="text-[#aeb8d0]">{label}</span><input readOnly value={value} className="h-11 rounded-lg border border-[#2a3558] bg-[#1b223d] px-3.5 text-[#8290b0] outline-none" /></label> }

export default ProfilePage
