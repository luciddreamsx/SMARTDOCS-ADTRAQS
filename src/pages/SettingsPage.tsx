import { useState } from 'react'
import type { Account } from '../App'
import AccountMenu from '../components/AccountMenu'
import gingoogSeal from '../assets/gingoog-seal.png'

type Props = { account: Account; onLogout: () => void; onDashboard: () => void; onDocumentEntry: () => void; onSignatory: () => void; onTracking: () => void; onReports: () => void; onUsers: () => void }
type ListKey = 'Office List' | 'Fund List' | 'Payroll/Voucher' | 'Particulars'

const initialLists: Record<ListKey, string[]> = {
  'Office List': ['CHO', 'CMO', 'PNP', 'CTO', 'CEO', 'RTC', 'CSWD'],
  'Fund List': ['General Fund', 'Special Education Fund', 'Trust Fund', 'MOOE', 'Capital Outlay'],
  'Payroll/Voucher': [
    'MORESCO II',
    'INNOVE COMMUNICATION INC.',
    'STEPH PC SOLUTION',
    'RAM SHURAB S. LANDIZA',
    'DENNIS GAMOLO DELO SANTOS',
    'GINGOOG SHELL FUEL STATION',
    'CITI GAS STATION',
    'PFS CORPORATION',
    'MYBEST GENERAL MERCHANDISE',
  ],
  Particulars: [
    'Payment Power Bill',
    'Payment Internet Bill',
    'Travelling Expenses',
    'Honorarium',
    'Gasoline',
    'Office Supplies',
    'Meals and Snacks',
  ],
}

function SettingsPage({ account, onLogout, onDashboard, onDocumentEntry, onSignatory, onTracking, onReports, onUsers }: Props) {
  const [activeList, setActiveList] = useState<ListKey>('Office List')
  const [lists, setLists] = useState(initialLists)
  const items = lists[activeList]

  function addItem() {
    const value = window.prompt(`Add item to ${activeList}`)?.trim()
    if (!value || items.some((item) => item.toLowerCase() === value.toLowerCase())) return
    setLists((current) => ({ ...current, [activeList]: [...current[activeList], value] }))
  }

  function editItem(index: number) {
    const value = window.prompt('Edit item', items[index])?.trim()
    if (!value || items.some((item, itemIndex) => itemIndex !== index && item.toLowerCase() === value.toLowerCase())) return
    setLists((current) => ({ ...current, [activeList]: current[activeList].map((item, itemIndex) => itemIndex === index ? value : item) }))
  }

  function removeItem(index: number) {
    if (!window.confirm(`Remove ${items[index]}?`)) return
    setLists((current) => ({ ...current, [activeList]: current[activeList].filter((_, itemIndex) => itemIndex !== index) }))
  }

  return <div className="min-h-screen bg-[#080b19] text-[#d8dbea]">
    <aside className="fixed inset-y-0 left-0 z-20 hidden w-64 border-r border-[#202641] bg-[#0b0f21] md:block"><div className="flex h-[67px] items-center gap-3 border-b border-[#202641] px-4"><a href="https://gingoog.gov.ph/city-profile/" target="_blank" rel="noopener noreferrer" className="flex-shrink-0"><img src={gingoogSeal} alt="Gingoog City seal" className="h-10 w-10 rounded-full object-contain hover:opacity-80 transition-opacity" /></a><span className="text-sm font-bold text-white">SMART DOCS</span></div><div className="border-b border-[#202641] px-4 py-3 text-sm text-[#8d96b5]">Role: <span className="text-[#7354ff]">{account.role}</span></div><nav className="mt-2 space-y-1 text-sm"><NavItem icon="≡" label="Dashboard" onClick={onDashboard} /><NavItem icon="≡" label="Document Entry" onClick={onDocumentEntry} /><NavItem icon="✎" label="Signatory" onClick={onSignatory} /><NavItem icon="⊕" label="Tracking Monitoring" onClick={onTracking} /><NavItem icon="▦" label="Reports" onClick={onReports} /><NavItem icon="◉" label="User Management" onClick={onUsers} /><NavItem icon="⚙" label="Settings" active /></nav></aside>
    <header className="fixed left-0 right-0 top-0 z-10 flex h-[67px] items-center justify-end border-b border-[#202641] bg-[#0b0f21]/95 px-4 md:left-64"><AccountMenu account={account} onLogout={onLogout} /></header>
    <main className="px-4 pb-10 pt-24 md:ml-64 md:px-6"><h1 className="text-xl font-bold text-white">Settings</h1><p className="mt-1 text-sm text-[#697392]">Admin only · Manage system lists</p><div className="mt-6 flex w-full overflow-x-auto rounded-2xl bg-[#131827] p-1">{(Object.keys(initialLists) as ListKey[]).map((list) => <button type="button" key={list} onClick={() => setActiveList(list)} className={`min-w-[170px] flex-1 whitespace-nowrap rounded-xl px-3 py-3 text-sm font-medium transition-colors ${activeList === list ? 'bg-[#704cf3] text-white' : 'text-[#7f89a8] hover:bg-[#1b223d] hover:text-white'}`}>{list}</button>)}</div><section className="mt-6 overflow-hidden rounded-2xl border border-[#202641] bg-[#131827]"><div className="flex items-center justify-between border-b border-[#202641] px-5 py-4"><h2 className="text-sm font-semibold text-white">{activeList}</h2><button type="button" onClick={addItem} className="rounded-lg bg-[#704cf3] px-4 py-2 text-sm font-semibold text-white hover:bg-[#805fff]">+ Add Item</button></div>{items.length > 0 ? <div className="space-y-2 p-5">{items.map((item, index) => <div className="flex items-center justify-between rounded-xl border border-[#293252] bg-[#1b223d] px-4 py-3" key={item}><span className="text-sm text-white">{item}</span><div className="flex gap-2"><button type="button" onClick={() => editItem(index)} className="rounded border border-[#293149] px-3 py-1.5 text-xs text-[#a8b0c4] hover:text-white">✎ Edit</button><button type="button" onClick={() => removeItem(index)} className="rounded border border-red-900 px-3 py-1.5 text-xs text-red-400 hover:bg-[#2a1b2b]">× Remove</button></div></div>)}</div> : <div className="flex min-h-[360px] items-center justify-center p-8 text-center"><div><div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#1b2340] text-2xl text-[#7356f5]">+</div><h2 className="text-lg font-semibold text-white">No {activeList.toLowerCase()} entries yet</h2><p className="mt-2 text-sm text-[#7e88a5]">Add an item when this list is needed.</p></div></div>}</section></main>
  </div>
}
function NavItem({ icon, label, active = false, onClick }: { icon: string; label: string; active?: boolean; onClick?: () => void }) { return <button type="button" onClick={onClick} className={`flex w-full items-center gap-4 border-l-2 px-5 py-3 text-left ${active ? 'border-[#714dff] bg-[#211b50] text-[#7959ff]' : 'border-transparent text-[#aeb5cc] hover:bg-[#141a31]'}`}><span className="w-3 text-center">{icon}</span><span>{label}</span></button> }
export default SettingsPage
