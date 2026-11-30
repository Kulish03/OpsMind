import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { AlertBanner } from '../components/common/AlertBanner'
import {
  Bot,
  Lock,
  Mail,
  ArrowRight,
  ShieldCheck,
  UserCheck,
  Calculator,
  Users,
  Sparkles,
} from 'lucide-react'

const ROLE_OPTIONS = [
  {
    id: 'admin',
    label: 'Admin',
    sublabel: 'Business Owner',
    email: 'demo@opsmind.io',
    password: 'Password123!',
    icon: ShieldCheck,
    badgeColor: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    activeRing: 'ring-2 ring-indigo-500 border-indigo-500 bg-indigo-50/50',
  },
  {
    id: 'manager',
    label: 'Manager',
    sublabel: 'Store Operations',
    email: 'manager@opsmind.io',
    password: 'Password123!',
    icon: UserCheck,
    badgeColor: 'bg-amber-50 text-amber-700 border-amber-200',
    activeRing: 'ring-2 ring-amber-500 border-amber-500 bg-amber-50/50',
  },
  {
    id: 'accountant',
    label: 'Accountant',
    sublabel: 'Finance & Audit',
    email: 'accountant@opsmind.io',
    password: 'Password123!',
    icon: Calculator,
    badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    activeRing: 'ring-2 ring-emerald-500 border-emerald-500 bg-emerald-50/50',
  },
  {
    id: 'staff',
    label: 'Staff',
    sublabel: 'POS Cashier',
    email: 'staff@opsmind.io',
    password: 'Password123!',
    icon: Users,
    badgeColor: 'bg-sky-50 text-sky-700 border-sky-200',
    activeRing: 'ring-2 ring-sky-500 border-sky-500 bg-sky-50/50',
  },
]

export const LoginPage = () => {
  const navigate = useNavigate()
  const { login, isAuthenticated } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [selectedRole, setSelectedRole] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  if (isAuthenticated) {
    navigate('/dashboard')
    return null
  }

  const handleSelectRole = (role) => {
    setSelectedRole(role.id)
    setEmail(role.email)
    setPassword(role.password)
    setError(null)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    const result = await login(email, password)
    setLoading(false)
    if (result.success) {
      navigate('/dashboard')
    } else {
      setError(result.message)
    }
  }

  return (
    <div className="min-h-screen flex flex-col justify-center py-12 sm:px-6 lg:px-8 bg-slate-50">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-600 to-indigo-500 flex items-center justify-center mx-auto shadow-lg shadow-indigo-500/25 mb-4">
          <Bot className="w-7 h-7 text-white" />
        </div>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          Sign in to OpsMind
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          AI-Powered Operations Copilot for SMEs
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-6 shadow-sm border border-slate-200/80 rounded-2xl sm:px-10">
          {error && (
            <div className="mb-5">
              <AlertBanner type="error" message={error} onDismiss={() => setError(null)} />
            </div>
          )}

          {/* Quick Demo Role Selector */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-600 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
                Select Demo Role
              </span>
              <span className="text-[11px] text-slate-400">1-click autofill</span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {ROLE_OPTIONS.map((role) => {
                const Icon = role.icon
                const isActive = selectedRole === role.id
                return (
                  <button
                    key={role.id}
                    type="button"
                    onClick={() => handleSelectRole(role)}
                    className={`flex items-start gap-2.5 p-2.5 rounded-xl border text-left transition-all ${
                      isActive
                        ? role.activeRing
                        : 'border-slate-200 bg-slate-50/50 hover:bg-slate-100/70 hover:border-slate-300'
                    }`}
                  >
                    <div
                      className={`p-1.5 rounded-lg border shrink-0 ${role.badgeColor}`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-900 leading-tight">
                        {role.label}
                      </p>
                      <p className="text-[10px] text-slate-500 truncate">
                        {role.sublabel}
                      </p>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="relative my-5">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-2 text-slate-400 font-medium">Or enter credentials</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
                htmlFor="email"
              >
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  id="email"
                  type="email"
                  required
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    setSelectedRole(null)
                  }}
                  className="w-full pl-10 pr-3 py-2.5 text-sm text-slate-900 font-medium bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition placeholder:text-slate-400"
                />
              </div>
            </div>

            <div>
              <label
                className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
                htmlFor="password"
              >
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  id="password"
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value)
                    setSelectedRole(null)
                  }}
                  className="w-full pl-10 pr-3 py-2.5 text-sm text-slate-900 font-medium bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition placeholder:text-slate-400"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 mt-2 bg-indigo-600 text-white font-medium py-2.5 px-4 rounded-xl hover:bg-indigo-700 focus:ring-4 focus:ring-indigo-200 transition disabled:opacity-50 shadow-sm"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Signing In...</span>
                </>
              ) : (
                <>
                  <span>Sign In as {selectedRole ? ROLE_OPTIONS.find((r) => r.id === selectedRole)?.label : 'User'}</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-slate-500">
            Need a new tenant workspace?{' '}
            <Link to="/register" className="font-semibold text-indigo-600 hover:text-indigo-500">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default LoginPage
