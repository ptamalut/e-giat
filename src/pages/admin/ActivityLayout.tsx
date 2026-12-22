import { ArrowLeft, Calendar, Copy, ExternalLink, MapPin, PowerOff } from 'lucide-react'
import { Link, NavLink, Outlet, useLocation, useOutletContext, useParams } from 'react-router-dom'
import { Empty, ErrorBox, Loading, PageHeader, useAsync, useToast } from '../../components/ui'
import { enabledMenus, menuOfPath, menuOn } from '../../lib/menus'
import { fmtDateRange } from '../../lib/format'
import { errMsg, supabase } from '../../lib/supabase'
import type { Activity } from '../../lib/types'
import { useSidebarActivity } from './AdminShell'
import { activityPhase, PHASE_LABEL, PHASE_TONE } from '../../lib/phase'
import { activityNav } from './nav'

export interface ActivityCtx { activity: Activity; reload: () => Promise<void> }
export const useActivity = () => useOutletContext<ActivityCtx>()

export default function ActivityLayout() {
  const { id } = useParams()
  const { data, error, loading, reload } = useAsync(async () => {
    const { data, error } = await supabase.from('activities').select('*').eq('id', id!).maybeSingle()
    if (error) throw new Error(errMsg(error))
    if (!data) throw new Error('Kegiatan tidak ditemukan.')
    return data as Activity
  }, [id])

  const { pathname } = useLocation()
  const toast = useToast()
  const menus = data ? enabledMenus(data) : []
  useSidebarActivity(data ? { id: data.id, name: data.name, statusLabel: PHASE_LABEL[activityPhase(data)], menus, publicAccess: data.public_access } : null)

  if (loading && !data) return <Loading />
  if (error || !data) return <ErrorBox error={error ?? 'Kegiatan tidak ditemukan.'} onRetry={() => void reload()} />
  // alamat menu yang dinonaktifkan (mis. dari bookmark) tidak dirender
  const blocked = (() => { const m = menuOfPath(pathname.split(`/kegiatan/${data.id}/`)[1] ?? ''); return m && !menuOn(data, m.key) ? m : null })()

  return (
    <>
      <PageHeader
        actions={data.public_access ? <>
          <a className="btn sm" href={`/k/${data.id}`} target="_blank" rel="noreferrer"><ExternalLink size={15} /> Halaman publik</a>
          <button type="button" className="btn sm ghost" onClick={() => { void navigator.clipboard.writeText(`${location.origin}/k/${data.id}`).then(() => toast('Link halaman publik disalin.', 'success'), () => toast(`${location.origin}/k/${data.id}`, 'info')) }}><Copy size={15} /> Salin link</button>
        </> : <span className="badge" title="Aktifkan di Ringkasan → Akses publik">Tidak tampil di halaman depan</span>}
        back={<Link to="/admin" className="crumb no-print"><ArrowLeft size={15} /> Semua kegiatan</Link>}
        title={data.name}
        subtitle={
          <div className="meta">
            <span className={`badge dot ${PHASE_TONE[activityPhase(data)]}`}>{PHASE_LABEL[activityPhase(data)]}</span>
            <span><Calendar size={15} /> {fmtDateRange(data.start_date, data.end_date)}</span>
            {data.location && <span><MapPin size={15} /> {data.location}</span>}
          </div>
        }
      />
      {/* di desktop menu ada di sidebar; di layar kecil tampil sebagai tab */}
      <nav className="tabs only-mobile" aria-label="Menu kegiatan">
        {activityNav(menus).map(({ to, label, icon: Icon, end }) => (
          <NavLink key={to} to={to} end={end} className={({ isActive }) => `tab ${isActive ? 'active' : ''}`}><Icon size={16} />{label}</NavLink>
        ))}
      </nav>
      {blocked
        ? <div className="card"><Empty icon={<PowerOff size={26} />} title={`Menu ${blocked.label} dinonaktifkan`}>
            Menu ini tidak aktif untuk kegiatan ini. Aktifkan di <Link to=".">Ringkasan → Menu kegiatan</Link> bila diperlukan.
          </Empty></div>
        : <Outlet context={{ activity: data, reload: () => reload(true) } satisfies ActivityCtx} />}
    </>
  )
}
