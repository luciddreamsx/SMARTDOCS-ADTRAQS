import { useState } from 'react'
import type { Account } from '../App'

type AccountMenuProps = { account: Account; onLogout: () => void }

function AccountMenu({ account, onLogout }: AccountMenuProps) {
  const [open, setOpen] = useState(false)
  const displayRole = account.role === 'Admin' ? 'Administrator' : 'Staff'

  return <div className="relative"><button type="button" aria-expanded={open} onClick={() => setOpen((isOpen) => !isOpen)} className="flex items-center gap-3 rounded-xl border border-[#2b3352] bg-[#171d38] px-3 py-2 text-left hover:bg-[#202746]"><span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#5b42e8] font-bold text-white">{account.fullName.charAt(0).toUpperCase()}</span><span className="hidden text-xs sm:block"><strong className="block text-white">{account.fullName}</strong><span className="text-[#7984a8]">{account.position}</span></span><span className="text-[#697394]">⌄</span></button>{open && <div className="absolute right-0 top-[calc(100%+10px)] z-30 w-[300px] overflow-hidden rounded-2xl border border-[#2b3352] bg-[#131827] shadow-2xl"><div className="flex items-center gap-4 px-5 py-5"><span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#5b42e8] text-xl font-bold text-white">{account.fullName.charAt(0).toUpperCase()}</span><div><h2 className="text-lg font-bold text-white">{account.fullName}</h2><p className="text-sm text-[#7f89a8]">{account.email}</p></div></div><div className="mx-5 mb-4 flex items-center justify-between rounded-xl bg-[#1b223d] px-4 py-3 text-sm"><span className="text-[#7b85a3]">Role</span><strong className="text-[#7b55ff]">{displayRole}</strong></div><div className="border-t border-[#252d48] px-4 py-3"><button type="button" onClick={() => setOpen(false)} className="w-full rounded-lg px-2 py-2 text-left text-sm text-[#b5bdd1] hover:bg-[#1b223d]">◉ View Profile</button></div><div className="border-t border-[#252d48] px-4 py-3"><button type="button" onClick={onLogout} className="w-full rounded-lg px-2 py-2 text-left text-sm text-red-400 hover:bg-[#2a1b2b]">◉ Logout</button></div></div>}</div>
}

export default AccountMenu
