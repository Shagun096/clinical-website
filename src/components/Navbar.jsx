// import { useState } from 'react'
// import { NavLink, Link } from 'react-router-dom'
// import { Menu, X, Stethoscope, CalendarPlus } from 'lucide-react'
// import { motion, AnimatePresence } from 'framer-motion'
// import { navLinks } from '../data/nav'
// import useScrollPosition from '../hooks/useScrollPosition'

// export default function Navbar() {
//   const [open, setOpen] = useState(false)
//   const scrolled = useScrollPosition(10)

//   return (
//     <header
//       className={`sticky top-0 z-50 transition-all duration-300 ${
//         scrolled ? 'bg-white/90 backdrop-blur-md shadow-softer' : 'bg-white/70 backdrop-blur-sm'
//       }`}
//     >
//       <nav className="max-w-7xl mx-auto px-6 lg:px-8">
//         <div className="flex items-center justify-between h-20">
//           <Link to="/" className="flex items-center gap-2.5 group" onClick={() => setOpen(false)}>
//             <span className="w-11 h-11 rounded-2xl bg-gradient-brand flex items-center justify-center shadow-soft group-hover:scale-105 transition-transform">
//               <Stethoscope size={22} className="text-white" />
//             </span>
//             <span className="flex flex-col leading-tight">
//               <span className="font-display font-bold text-lg text-ink">Neetu's Lab</span>
//               <span className="text-[11px] text-primary-500 font-medium tracking-wide">Women's Healthcare</span>
//             </span>
//           </Link>

//           <div className="hidden lg:flex items-center gap-1">
//             {navLinks.map((link) => (
//               <NavLink
//                 key={link.path}
//                 to={link.path}
//                 className={({ isActive }) =>
//                   `px-4 py-2 rounded-full text-sm font-semibold transition-colors duration-200 ${
//                     isActive
//                       ? 'text-primary bg-primary-50'
//                       : 'text-ink/70 hover:text-primary hover:bg-primary-50/60'
//                   }`
//                 }
//               >
//                 {link.label}
//               </NavLink>
//             ))}
//           </div>

//           <div className="hidden lg:flex items-center gap-3">
//             <Link to="/appointment" className="btn-gradient text-sm py-2.5 px-5">
//               <CalendarPlus size={16} />
//               Book Appointment
//             </Link>
//           </div>

//           <button
//             className="lg:hidden w-10 h-10 rounded-full flex items-center justify-center bg-primary-50 text-primary"
//             onClick={() => setOpen((o) => !o)}
//             aria-label="Toggle menu"
//           >
//             {open ? <X size={20} /> : <Menu size={20} />}
//           </button>
//         </div>
//       </nav>

//       <AnimatePresence>
//         {open && (
//           <motion.div
//             initial={{ height: 0, opacity: 0 }}
//             animate={{ height: 'auto', opacity: 1 }}
//             exit={{ height: 0, opacity: 0 }}
//             transition={{ duration: 0.25 }}
//             className="lg:hidden overflow-hidden bg-white border-t border-primary-50"
//           >
//             <div className="px-6 py-4 flex flex-col gap-1">
//               {navLinks.map((link) => (
//                 <NavLink
//                   key={link.path}
//                   to={link.path}
//                   onClick={() => setOpen(false)}
//                   className={({ isActive }) =>
//                     `px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
//                       isActive ? 'text-primary bg-primary-50' : 'text-ink/70'
//                     }`
//                   }
//                 >
//                   {link.label}
//                 </NavLink>
//               ))}
//               <Link to="/appointment" onClick={() => setOpen(false)} className="btn-gradient mt-2 text-sm py-3 w-full">
//                 <CalendarPlus size={16} />
//                 Book Appointment
//               </Link>
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </header>
//   )
// }
import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { Stethoscope, CalendarPlus } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { navLinks } from '../data/nav'
import useScrollPosition from '../hooks/useScrollPosition'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const scrolled = useScrollPosition(10)

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-xl shadow-lg border-pink-100'
          : 'bg-gradient-to-r from-pink-50 via-white to-purple-50 backdrop-blur-sm border-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-8">
        <div
          className={`flex items-center justify-between transition-all duration-300 ${
            scrolled ? 'h-16 lg:h-[4.25rem]' : 'h-20 lg:h-24'
          }`}
        >
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group" onClick={() => setOpen(false)}>
            <span
              className={`rounded-2xl bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center shadow-md group-hover:scale-105 transition-all duration-300 ${
                scrolled ? 'w-10 h-10' : 'w-12 h-12'
              }`}
            >
              <Stethoscope size={scrolled ? 20 : 24} className="text-white" />
            </span>
            <span className="flex flex-col leading-tight">
              <span
                className={`font-display font-bold text-ink transition-all duration-300 ${
                  scrolled ? 'text-2xl' : 'text-3xl'
                }`}
              >
                Neetu's Lab
              </span>
              <span className="text-sm tracking-widest text-gray-500 uppercase">
                Women's Health &amp; Diagnostic Centre
              </span>
            </span>
          </Link>

          {/* Desktop nav links */}
          <div className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `group relative py-5 text-lg font-semibold uppercase tracking-wide transition-colors duration-200 ${
                    isActive ? 'text-pink-600 font-bold' : 'text-ink/70 hover:text-pink-600'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    <span
                      className={`absolute left-0 -bottom-0.5 h-0.5 w-full bg-gradient-to-r from-pink-500 to-purple-600 origin-left transition-transform duration-300 ${
                        isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </div>

          {/* Desktop CTA
          <div className="hidden lg:flex items-center"> */}
          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center ml-8 xl:ml-12">
            <Link
              to="/appointment"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold text-base px-7 py-3 shadow-md transition-all duration-300 hover:scale-105 hover:shadow-xl"
            >
              <CalendarPlus size={18} />
              Book Appointment
            </Link>
          </div>

          {/* Animated hamburger */}
          <button
            className="lg:hidden relative w-11 h-11 rounded-full flex items-center justify-center bg-pink-50 text-pink-600"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            <span className="relative w-5 h-4 flex flex-col justify-between">
              <motion.span
                animate={open ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.25 }}
                className="block h-0.5 w-full bg-current rounded-full origin-center"
              />
              <motion.span
                animate={open ? { opacity: 0 } : { opacity: 1 }}
                transition={{ duration: 0.2 }}
                className="block h-0.5 w-full bg-current rounded-full"
              />
              <motion.span
                animate={open ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.25 }}
                className="block h-0.5 w-full bg-current rounded-full origin-center"
              />
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile slide-in menu */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40 bg-ink/40 backdrop-blur-sm lg:hidden"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
              className="fixed top-0 right-0 z-50 h-full w-[82%] max-w-sm bg-white shadow-2xl lg:hidden flex flex-col"
            >
              <div className="flex items-center justify-between px-6 py-6 border-b border-pink-100">
                <span className="font-display font-bold text-xl text-ink">Menu</span>
                <button
                  onClick={() => setOpen(false)}
                  className="w-10 h-10 rounded-full flex items-center justify-center bg-pink-50 text-pink-600"
                  aria-label="Close menu"
                >
                  <motion.span
                    animate={{ rotate: 45 }}
                    className="relative w-4 h-4 flex items-center justify-center"
                  >
                    <span className="absolute w-4 h-0.5 bg-current rounded-full" />
                    <span className="absolute w-4 h-0.5 bg-current rounded-full rotate-90" />
                  </motion.span>
                </button>
              </div>

              <div className="flex flex-col gap-2 px-6 py-6 overflow-y-auto">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.path}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.08 + i * 0.05 }}
                  >
                    <NavLink
                      to={link.path}
                      onClick={() => setOpen(false)}
                      className={({ isActive }) =>
                        `block px-5 py-4 rounded-2xl text-lg font-semibold uppercase tracking-wide transition-colors ${
                          isActive
                            ? 'text-pink-600 font-bold bg-pink-50'
                            : 'text-ink/70 hover:text-pink-600 hover:bg-pink-50/60'
                        }`
                      }
                    >
                      {link.label}
                    </NavLink>
                  </motion.div>
                ))}
              </div>

              <div className="mt-auto px-6 py-6 border-t border-pink-100">
                <Link
                  to="/appointment"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold text-lg px-7 py-4 shadow-md transition-all duration-300 active:scale-95 w-full"
                >
                  <CalendarPlus size={20} />
                  Book Appointment
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}
