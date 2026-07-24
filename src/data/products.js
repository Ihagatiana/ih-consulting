import { FaGlobe, FaShoppingCart, FaChartBar, FaPalette, FaUserFriends, FaMobileAlt } from 'react-icons/fa'

// Product catalogue. Text (name/description) comes from the i18n files
// under products.items.<id>; here we only keep the stable id, its icon,
// its category (for the catalogue grouping on the Products page) and a
// themed cover photo (fixed Unsplash id, same 16/10 crop everywhere).
const IMG = (id) => `https://images.unsplash.com/photo-${id}?w=640&h=400&fit=crop&q=80`

export const products = [
  { id: 'starterSite', icon: FaGlobe, category: 'presence', image: IMG('1498050108023-c5249f4df085') },
  { id: 'ecommerce', icon: FaShoppingCart, category: 'presence', image: IMG('1556742049-0cfed4f6a45d') },
  { id: 'dashboard', icon: FaChartBar, category: 'apps', image: IMG('1551288049-bebda4e38f71') },
  { id: 'portalClient', icon: FaUserFriends, category: 'apps', image: IMG('1454165804606-c3d57bc86b40') },
  { id: 'mobileApp', icon: FaMobileAlt, category: 'apps', image: IMG('1512941937669-90a1b58e7e9c') },
  { id: 'branding', icon: FaPalette, category: 'branding', image: IMG('1626785774573-4b799315345d') },
]

export const productCategories = ['presence', 'apps', 'branding']
