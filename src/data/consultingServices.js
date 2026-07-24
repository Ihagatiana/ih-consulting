import { FaCompass, FaCode, FaGraduationCap, FaSearch, FaPlug, FaSyncAlt } from 'react-icons/fa'

// Consulting service catalogue. Text (title/text) comes from the i18n files
// under consulting.services.<id>; here we only keep the stable id, its icon
// and its category (for the catalogue grouping on the Consulting page).
export const consultingServices = [
  { id: 'strategy', icon: FaCompass, category: 'strategy' },
  { id: 'audit', icon: FaSearch, category: 'strategy' },
  { id: 'development', icon: FaCode, category: 'delivery' },
  { id: 'apiIntegration', icon: FaPlug, category: 'delivery' },
  { id: 'modernization', icon: FaSyncAlt, category: 'delivery' },
  { id: 'training', icon: FaGraduationCap, category: 'training' },
]

export const consultingCategories = ['strategy', 'delivery', 'training']
