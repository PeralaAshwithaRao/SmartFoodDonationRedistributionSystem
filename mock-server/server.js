import express from 'express'
import { createServer } from 'http'
import { Server } from 'socket.io'
import cors from 'cors'

const app = express()
app.use(cors())
app.use(express.json())
const httpServer = createServer(app)
const io = new Server(httpServer, { cors: { origin: '*' } })
let donations = [
  { id:'FD-1048', title:'Fresh vegetable pulao', quantity:45, status:'Awaiting NGO', hours:2.4 },
  { id:'FD-1047', title:'Seasonal fruit boxes', quantity:24, status:'Accepted', hours:4.1 }
]
app.get('/api/v1/health', (_req,res)=>res.json({status:'ok',service:'KindKart mock API'}))
app.get('/api/v1/donations', (_req,res)=>res.json(donations))
app.post('/api/v1/donations', (req,res)=>{
  const item={id:`FD-${Date.now().toString().slice(-5)}`,...req.body,status:'Awaiting NGO'}
  donations=[item,...donations];io.emit('donation:created',item);res.status(201).json(item)
})
app.patch('/api/v1/donations/:id/status',(req,res)=>{
  donations=donations.map(d=>d.id===req.params.id?{...d,...req.body}:d)
  const item=donations.find(d=>d.id===req.params.id);io.emit('donation:updated',item);res.json(item)
})
io.on('connection',socket=>{
  socket.emit('server:hello',{message:'Connected to KindKart demo live updates'})
  socket.on('volunteer:location',payload=>io.emit('volunteer:location',payload))
  socket.on('donation:subscribe',id=>socket.join(`donation:${id}`))
})
setInterval(()=>io.emit('demo:heartbeat',{at:new Date().toISOString()}),15000)
const port=4000
httpServer.listen(port,()=>console.log(`KindKart mock API + Socket.IO running on http://localhost:${port}`))
