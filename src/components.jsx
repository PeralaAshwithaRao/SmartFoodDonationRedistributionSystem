import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Clock3, MapPin, Bell, Leaf, ArrowUpRight, CheckCircle2, AlertTriangle, Moon, Sun } from 'lucide-react'
import { useStore } from './store'

export function StatCard({ label, value, note, icon: Icon, accent='green' }) {
  return <motion.div whileHover={{ y:-3 }} className="panel stat-card">
    <div className={`stat-icon ${accent}`}><Icon size={21}/></div><p className="muted small">{label}</p>
    <div className="stat-value">{value}</div><p className="small positive">{note}</p>
  </motion.div>
}
export function FreshnessBadge({ hours=2 }) {
  const state = hours <= 0 ? 'EXPIRED' : hours < .5 ? 'URGENT' : hours < 1.5 ? 'USE SOON' : 'FRESH'
  return <span className={`freshness ${state.toLowerCase().replace(' ','-')}`}><span/> {state}</span>
}
export function CountdownTimer({ hours=2 }) {
  const [remaining, setRemaining] = useState(Math.max(0, Math.floor(hours*3600)))
  useEffect(() => { setRemaining(Math.max(0, Math.floor(hours*3600))); const t=setInterval(()=>setRemaining(v=>Math.max(0,v-1)),1000); return ()=>clearInterval(t) }, [hours])
  const h=Math.floor(remaining/3600), m=Math.floor((remaining%3600)/60), s=remaining%60
  return <span className="countdown"><Clock3 size={14}/> {remaining===0?'Expired':`${h}h ${m}m ${s}s left`}</span>
}
export function DonationCard({ donation, onClick }) {
  return <motion.article whileHover={{y:-3}} className="panel donation-card">
    <img src={donation.image} alt={donation.title}/>
    <div className="donation-content"><div className="between"><span className="eyebrow">{donation.type}</span><FreshnessBadge hours={donation.hours}/></div>
      <h3>{donation.title}</h3><p className="muted small">{donation.donor} · {donation.quantity} {donation.unit}</p>
      <p className="muted small"><MapPin size={14}/> {donation.location}</p><CountdownTimer hours={donation.hours}/>
      <button className="btn btn-outline full" onClick={onClick}>View donation <ArrowUpRight size={16}/></button>
    </div>
  </motion.article>
}
export function StatusTimeline({ status='Accepted' }) {
  const steps=['Posted','Accepted','Picked Up','In Transit','Delivered','Confirmed']
  const active=Math.max(0,steps.indexOf(status))
  return <div className="timeline">{steps.map((s,i)=><div className={`timeline-step ${i<=active?'done':''}`} key={s}><div className="timeline-dot">{i<active?<CheckCircle2 size={14}/>:i+1}</div><span>{s}</span></div>)}</div>
}
export function NotificationBell() {
  const [open,setOpen]=useState(false)
  return <div className="relative"><button className="icon-btn" aria-label="Notifications" onClick={()=>setOpen(!open)}><Bell size={19}/><i className="bell-dot"/></button>
    {open&&<div className="popover"><b>Notifications</b><p className="small muted">Your latest activity is up to date.</p><div className="notification-item">Donation accepted <span className="small muted">2 min ago</span></div><div className="notification-item">Volunteer assigned <span className="small muted">18 min ago</span></div></div>}
  </div>
}
export function ThemeButton() {
  const {dark,toggleDark}=useStore()
  return <button className="icon-btn" onClick={toggleDark} aria-label="Toggle dark mode">{dark?<Sun size={18}/>:<Moon size={18}/>}</button>
}
export function EmptyState({ title='Nothing here yet', body='New activity will appear here.' }) {
  return <div className="empty"><div className="empty-icon"><Leaf size={25}/></div><h3>{title}</h3><p className="muted">{body}</p></div>
}
