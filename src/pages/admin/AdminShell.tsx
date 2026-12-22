import { Contact, ExternalLink, Globe, LayoutGrid, LogOut, Settings } from 'lucide-react'
import { createContext, useContext, useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../../auth/AuthContext'
import { BrandMark, useBrand } from '../../components/brand'
import { ThemeToggle } from '../../components/theme'
import { ActionMenu } from '../../components/ui'
import type { MenuKey } from '../../lib/menus'
import { activityNav } from './nav'

interface SideActivity { id: string; name: string; statusLabel: string; menus: MenuKey[]; /** tampil di halaman depan (masuk dengan NIP) */ publicAccess?: boolean }
const SideCtx = createContext<(a: SideActivity | null) => void>(() => {})

/** Dipakai halaman kegiatan agar sidebar menampilkan menu kegiatan yang sedang dibuka. */
export function useSidebarActivity(a: SideActivity | null) {
  const set = useContext(SideCtx)
  const key = a ? `${a.id}|${a.name}|${a.statusLabel}|${a.menus.join(',')}|${a.publicAccess ? 1 : 0}` : ''
  useEffect(() => {
    set(a)
    return () => set(null)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, set])
}

export function Brand({ to = '/admin' }: { to?: string }) {
  const { settings } = useBrand()
  return <Link to={to} className="brand"><BrandMark size={18} />{settings.app_name}</Link>
}

export default function AdminShell() {
  const { session, signOut } = useAuth()
  const [act, setAct] = useState<SideActivity | null>(null)
  const email = session?.user.email ?? ''
  const nav = useNavigate()

  return (
    <SideCtx.Provider value={setAct}>
      <div className="shell">
        <aside className="sidebar" aria-label="Menu utama">
          <Brand />
          <nav className="side-nav">
            <NavLink to="/admin" end className={({ isActive }) => `side-link ${isActive ? 'active' : ''}`}>
              <LayoutGrid size={18} /> Semua kegiatan
            </NavLink>
            <NavLink to="/admin/pegawai" className={({ isActive }) => `side-link ${isActive ? 'active' : ''}`}>
              <Contact size={18} /> Data pegawai
            </NavLink>
            <NavLink to="/admin/pengaturan" className={({ isActive }) => `side-link ${isActive ? 'active' : ''}`}>
              <Settings size={18} /> Pengaturan aplikasi
            </NavLink>
            {act && (
              <>
                <div className="side-label">Kegiatan dibuka</div>
                <div className="side-activity"><b>{act.name}</b><span>{act.statusLabel}</span></div>
                {activityNav(act.menus).map(({ to, label, icon: Icon, end }) => (
                  <NavLink key={to} to={`/admin/kegiatan/${act.id}${to ? '/' + to : ''}`} end={end}
                    className={({ isActive }) => `side-link ${isActive ? 'active' : ''}`}>
                    <Icon size={18} /> {label}
                  </NavLink>
                ))}
                {act.publicAccess && (
                  <a className="side-link" href={`/k/${act.id}`} target="_blank" rel="noreferrer">
                    <ExternalLink size={18} /> Halaman publik kegiatan
                  </a>
                )}
              </>
            )}
            <div className="side-label">Halaman publik</div>
            <a className="side-link" href="/" target="_blank" rel="noreferrer"><Globe size={18} /> Halaman depan</a>
          </nav>
          <div className="side-theme"><span>Tema</span><ThemeToggle onDark /></div>
          <div className="side-foot">
            <span className="avatar" aria-hidden>{email.slice(0, 1).toUpperCase() || '?'}</span>
            <div className="who"><b>{email}</b><span>Panitia</span></div>
            <button className="icon-btn" onClick={() => void signOut()} aria-label="Keluar" title="Keluar"><LogOut size={18} /></button>
          </div>
        </aside>

        <div className="main">
          <header className="mobilebar">
            <div className="container">
              <Brand />
              <span className="spacer" />
              <ThemeToggle />
              <ActionMenu iconOnly label="Menu" items={[
                { label: 'Semua kegiatan', icon: <LayoutGrid size={16} />, onSelect: () => nav('/admin') },
                { label: 'Data pegawai', icon: <Contact size={16} />, onSelect: () => nav('/admin/pegawai') },
                { label: 'Pengaturan aplikasi', icon: <Settings size={16} />, onSelect: () => nav('/admin/pengaturan') },
                ...(act?.publicAccess ? [{ label: 'Halaman publik kegiatan', hint: act.name, icon: <ExternalLink size={16} />, onSelect: () => { window.open(`/k/${act.id}`, '_blank', 'noopener') } }] : []),
                { label: 'Halaman depan', icon: <Globe size={16} />, onSelect: () => { window.open('/', '_blank', 'noopener') } },
              ]} />
              <button className="icon-btn" onClick={() => void signOut()} aria-label="Keluar" title="Keluar"><LogOut size={18} /></button>
            </div>
          </header>
          <main className="container page"><Outlet /></main>
        </div>
      </div>
    </SideCtx.Provider>
  )
}
