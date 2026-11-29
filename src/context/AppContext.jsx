import { createContext, useContext, useEffect, useReducer } from 'react'
import { SEED_BOOKINGS, SEED_CERTIFICATES, SEED_TRANSACTIONS, creditsFor } from '../data/sampleData'
import { loadState, saveState } from '../services/api'

const AppContext = createContext(null)

const initial = {
  user: null, // { name, email, isAdmin }
  certificates: SEED_CERTIFICATES,
  bookings: SEED_BOOKINGS,
  transactions: SEED_TRANSACTIONS,
  reviews: [], // reviews written by the demo user after completed sessions
  // profile verification of the demo user, derived from approved certificates
}

const today = () => new Date().toISOString().slice(0, 10)

function reducer(state, action) {
  switch (action.type) {
    case 'LOGIN':
      return { ...state, user: action.user }
    case 'LOGOUT':
      return { ...state, user: null }
    case 'ADD_CERT': {
      const id = 'C-' + (1000 + state.certificates.length + 1)
      // Duplicate detection: the same file (same fingerprint) was already submitted.
      // It is only FLAGGED for the reviewer, never rejected automatically.
      const same = action.cert.fileHash && state.certificates.find((c) => c.fileHash === action.cert.fileHash)
      const flag = same ? `Same file as ${same.id} (${same.skill}). Check whose name is on the certificate.` : ''
      const cert = {
        ...action.cert, id, userId: 'me', status: 'Pending', note: '', submittedAt: today(), flag,
        history: [{ status: 'Pending', at: today(), by: 'System', note: flag ? 'Submitted by user - flagged: duplicate file' : 'Submitted by user' }],
      }
      return { ...state, certificates: [cert, ...state.certificates] }
    }
    case 'REVIEW_CERT': {
      const { id, status, note, method } = action
      return {
        ...state,
        certificates: state.certificates.map((c) =>
          c.id === id
            ? {
                ...c, status, note, method: method || c.method,
                history: [...c.history, { status, at: today(), by: action.by || 'Admin', note: note || '(no note)' }],
              }
            : c
        ),
      }
    }
    case 'BOOK': {
      const b = action.booking
      const booking = { ...b, id: 'B-' + (state.bookings.length + 1), status: 'Pending' }
      return { ...state, bookings: [booking, ...state.bookings] }
    }
    case 'BOOKING_STATUS': {
      // Prototype: the teacher's decision is simulated by the user.
      const { id, status } = action
      let transactions = state.transactions
      const target = state.bookings.find((b) => b.id === id)
      if (status === 'Completed' && target && target.status !== 'Completed') {
        transactions = [
          { id: 'T-' + (transactions.length + 1), label: `Learned: ${target.skill} (${target.duration} min)`, amount: -target.credits, date: today() },
          ...transactions,
        ]
      }
      return {
        ...state, transactions,
        bookings: state.bookings.map((b) => {
          if (b.id !== id) return b
          // Prototype: when the teacher accepts, they add the Zoom link for the session.
          const zoomUrl = status === 'Accepted' && !b.zoomUrl
            ? 'https://zoom.us/j/' + String(Math.floor(1e10 + Math.random() * 9e10))
            : b.zoomUrl
          return { ...b, status, zoomUrl }
        }),
      }
    }
    case 'ADD_MATERIAL': {
      const material = { name: action.name, addedAt: today() }
      return {
        ...state,
        bookings: state.bookings.map((b) => (b.id === action.id ? { ...b, materials: [...(b.materials || []), material] } : b)),
      }
    }
    case 'ADD_REVIEW': {
      const { bookingId, rating, text } = action
      const booking = state.bookings.find((b) => b.id === bookingId)
      if (!booking || booking.status !== 'Completed' || booking.review) return state // only once, only after completion
      const review = { teacherId: booking.teacherId, by: state.user?.name || 'You', rating, text, date: today() }
      return {
        ...state,
        reviews: [review, ...state.reviews],
        bookings: state.bookings.map((b) => (b.id === bookingId ? { ...b, review } : b)),
      }
    }
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initial, (init) => ({ ...init, ...(loadState() || {}) }))
  useEffect(() => {
    saveState(state)
  }, [state])

  const balance = state.transactions.reduce((sum, t) => sum + t.amount, 0)
  // Credits reserved by requested or accepted sessions. They can't be spent twice.
  const held = state.bookings
    .filter((b) => b.status === 'Pending' || b.status === 'Accepted')
    .reduce((sum, b) => sum + b.credits, 0)
  const available = balance - held

  // The demo user's strongest verification, derived from reviewed certificates
  const mine = state.certificates.filter((c) => c.userId === 'me' && c.status === 'Verified')
  const hasExt = mine.some((c) => c.type === 'external')
  const hasInt = mine.some((c) => c.type === 'internal')
  const myVerification = hasExt && hasInt ? 'both' : hasExt ? 'external' : hasInt ? 'internal' : 'none'

  return (
    <AppContext.Provider value={{ state, dispatch, balance, held, available, myVerification, creditsFor }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => useContext(AppContext)
