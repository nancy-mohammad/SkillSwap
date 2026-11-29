// Small service layer. Components call these functions instead of importing mock data directly,
// so the data source can later be swapped for real fetch() calls to the Express API.
import { TEACHERS } from '../data/sampleData'

// Only teachers with an approved proof (certificate or SkillSwap assessment) are listed.
const canTeach = (t) => t.verification !== 'none'

export const getTeachers = () => TEACHERS.filter(canTeach)
export const getTeacherById = (id) => getTeachers().find((t) => String(t.id) === String(id))

const KEY = 'skillswap_state_v3' // bump when sample data changes so old browser data is ignored
export const loadState = () => {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}
export const saveState = (state) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    /* storage unavailable - prototype keeps working in memory */
  }
}
