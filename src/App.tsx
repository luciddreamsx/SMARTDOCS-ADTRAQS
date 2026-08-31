import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage'
import DashboardPage from './pages/DashboardPage'
import StaffDashboardPage from './pages/StaffDashboardPage'
import DocumentEntryPage from './pages/DocumentEntryPage'
import SignatoryPage from './pages/SignatoryPage'
import TrackingMonitoringPage from './pages/TrackingMonitoringPage'
import ReportsPage from './pages/ReportsPage'
import UserManagementPage from './pages/UserManagementPage'
import SettingsPage from './pages/SettingsPage'
import ProfilePage from './pages/ProfilePage'
import ExternalSystemPage from './pages/ExternalSystemPage'
import { useState } from 'react'

export type Account = {
  fullName: string
  username: string
  email: string
  password: string
  position: string
  office: string
  role: 'Admin' | 'Staff'
  lastLogin?: string
  lastLogout?: string
}

const defaultAdmin: Account = {
  fullName: 'Juan Dela Cruz',
  username: 'admin',
  email: 'admin',
  password: 'admin',
  position: 'Administrator',
  office: "City Mayor's Office",
  role: 'Admin',
  lastLogin: '',
  lastLogout: '',
}

const defaultStaff: Account = {
  fullName: 'Juan Dela Cruz',
  username: 'staff',
  email: 'staff',
  password: 'staff',
  position: 'Staff',
  office: 'CHO',
  role: 'Staff',
  lastLogin: '',
  lastLogout: '',
}

function loadAccounts(): Account[] {
  const savedAccounts = localStorage.getItem('smart-docs-accounts')
  if (!savedAccounts) {
    localStorage.setItem('smart-docs-accounts', JSON.stringify([defaultAdmin, defaultStaff]))
    return [defaultAdmin, defaultStaff]
  }

  try {
    const accounts = JSON.parse(savedAccounts) as Account[]
    let updated = [...accounts]
    if (!updated.some((account) => account.email.toLowerCase() === defaultAdmin.email)) {
      updated = [defaultAdmin, ...updated]
    }
    if (!updated.some((account) => account.email.toLowerCase() === defaultStaff.email)) {
      updated = [...updated, defaultStaff]
    }
    if (updated.length !== accounts.length) {
      localStorage.setItem('smart-docs-accounts', JSON.stringify(updated))
    }
    return updated
  } catch {
    localStorage.setItem('smart-docs-accounts', JSON.stringify([defaultAdmin, defaultStaff]))
    return [defaultAdmin, defaultStaff]
  }
}

function App() {
  const [page, setPage] = useState<'login' | 'signup' | 'dashboard' | 'document-entry' | 'signatory' | 'tracking' | 'reports' | 'users' | 'settings' | 'profile' | 'external' | 'budget' | 'accounting' | 'processor'>('login')
  const [account, setAccount] = useState<Account | null>(null)
  const [signupMessage, setSignupMessage] = useState('')

  function handleLogin(email: string, password: string) {
    const accounts = loadAccounts()
    const matchingAccount = accounts.find(
      (candidate) =>
        (candidate.email.toLowerCase() === email.toLowerCase() || (candidate.username ?? candidate.email).toLowerCase() === email.toLowerCase()) &&
        candidate.password === password,
    )
    if (matchingAccount) {
      const loggedInAccount = { ...matchingAccount, lastLogin: new Date().toISOString(), lastLogout: '' }
      const updatedAccounts = accounts.map((candidate) => candidate.email === matchingAccount.email ? loggedInAccount : candidate)
      localStorage.setItem('smart-docs-accounts', JSON.stringify(updatedAccounts))
      setAccount(loggedInAccount)
      return true
    }
    return false
  }

  function handleSignup(newAccount: Account) {
    const accounts = loadAccounts()
    const usernameExists = accounts.some((account) => account.username?.toLowerCase() === newAccount.username.toLowerCase())
    const emailExists = accounts.some((account) => account.email.toLowerCase() === newAccount.email.toLowerCase())

    if (usernameExists || emailExists) {
      return false
    }

    localStorage.setItem('smart-docs-accounts', JSON.stringify([...accounts, newAccount]))
    setSignupMessage('Account created successfully. Please login with your new account.')
    setPage('login')
    return true
  }

  function handleLogout() {
    if (account) {
      const loggedOutAccount = { ...account, lastLogout: new Date().toISOString() }
      const accounts = loadAccounts().map((candidate) => candidate.email === account.email ? loggedOutAccount : candidate)
      localStorage.setItem('smart-docs-accounts', JSON.stringify(accounts))
    }
    setAccount(null)
    setPage('login')
  }

  if (account) {
    if (page === 'document-entry') {
      return <DocumentEntryPage account={account} onLogout={handleLogout} onDashboard={() => setPage('dashboard')} onSignatory={() => setPage('signatory')} onTracking={() => setPage('tracking')} onReports={() => setPage('reports')} onUsers={() => setPage('users')} onSettings={() => setPage('settings')} />
    }
    if (page === 'signatory') {
      return <SignatoryPage account={account} onLogout={handleLogout} onDashboard={() => setPage('dashboard')} onDocumentEntry={() => setPage('document-entry')} onTracking={() => setPage('tracking')} onReports={() => setPage('reports')} onUsers={() => setPage('users')} onSettings={() => setPage('settings')} />
    }
    if (page === 'tracking') {
      return <TrackingMonitoringPage account={account} onLogout={handleLogout} onDashboard={() => setPage('dashboard')} onDocumentEntry={() => setPage('document-entry')} onSignatory={() => setPage('signatory')} onReports={() => setPage('reports')} onUsers={() => setPage('users')} onSettings={() => setPage('settings')} />
    }
    if (page === 'reports') {
      return <ReportsPage account={account} onLogout={handleLogout} onDashboard={() => setPage('dashboard')} onDocumentEntry={() => setPage('document-entry')} onSignatory={() => setPage('signatory')} onTracking={() => setPage('tracking')} onUsers={() => setPage('users')} onSettings={() => setPage('settings')} />
    }
    if (page === 'users') {
      return <UserManagementPage account={account} accounts={loadAccounts()} onLogout={handleLogout} onDashboard={() => setPage('dashboard')} onDocumentEntry={() => setPage('document-entry')} onSignatory={() => setPage('signatory')} onTracking={() => setPage('tracking')} onReports={() => setPage('reports')} onSettings={() => setPage('settings')} />
    }
    if (page === 'settings') {
      return <SettingsPage account={account} onLogout={handleLogout} onDashboard={() => setPage('dashboard')} onDocumentEntry={() => setPage('document-entry')} onSignatory={() => setPage('signatory')} onTracking={() => setPage('tracking')} onReports={() => setPage('reports')} onUsers={() => setPage('users')} />
    }
    if (page === 'profile') {
      return <ProfilePage account={account} onLogout={handleLogout} onDashboard={() => setPage('dashboard')} />
    }
    // Dashboard — branch by role
    if (account.role === 'Staff') {
      return <StaffDashboardPage account={account} onLogout={handleLogout} onDocumentEntry={() => setPage('document-entry')} onSignatory={() => setPage('signatory')} onTracking={() => setPage('tracking')} onReports={() => setPage('reports')} onProfile={() => setPage('profile')} />
    }
    return <DashboardPage account={account} onLogout={handleLogout} onDocumentEntry={() => setPage('document-entry')} onSignatory={() => setPage('signatory')} onTracking={() => setPage('tracking')} onReports={() => setPage('reports')} onUsers={() => setPage('users')} onSettings={() => setPage('settings')} onProfile={() => setPage('profile')} />
  }

  if (page === 'external') {
    return <ExternalSystemPage onBack={() => setPage('login')} office="City Treasurer's Office" accent="blue" />
  }
  if (page === 'budget') {
    return <ExternalSystemPage onBack={() => setPage('login')} office="City Budget Office" accent="orange" />
  }
  if (page === 'accounting') {
    return <ExternalSystemPage onBack={() => setPage('login')} office="City Accountant's Office" accent="green" />
  }
  if (page === 'processor') {
    return <ExternalSystemPage onBack={() => setPage('login')} office="Processor View" accent="purple" readOnly />
  }

  return page === 'login' ? (
    <LoginPage onSignup={() => { setSignupMessage(''); setPage('signup') }} onLogin={handleLogin} signupMessage={signupMessage} onExternalSystem={() => setPage('external')} onBudgetOffice={() => setPage('budget')} onAccountingOffice={() => setPage('accounting')} onProcessorView={() => setPage('processor')} />
  ) : (
    <SignupPage onLogin={() => setPage('login')} onSignup={handleSignup} />
  )
}

export default App
