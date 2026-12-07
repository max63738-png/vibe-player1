// VIBE PLAYER API adapter scaffold.
// Do not place partner secrets in browser code or commit .env.
import express from 'express';
import dotenv from 'dotenv';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
dotenv.config();
const app=express(); const port=process.env.PORT||3000;
const __dirname=path.dirname(fileURLToPath(import.meta.url));
app.use(express.json());
app.use(express.static(path.join(__dirname,'../public')));
const configured=Boolean(process.env.ZAYCEV_API_BASE && process.env.ZAYCEV_API_KEY);
app.get('/api/status',(req,res)=>res.json({configured,provider:'zaycev',mode:configured?'configured':'waiting_for_official_credentials'}));
app.get('/api/search',async(req,res)=>{
 if(!configured)return res.status(503).json({message:'Официальный API пока не настроен. Нужны документация, базовый URL и ключ партнёра.'});
 // Implement this adapter only against the partner documentation supplied by Zaycev.net.
 // Expected normalized response: { tracks: [{ id, title, artist, artworkUrl }] }
 return res.status(501).json({message:'Адаптер ожидает официальную схему метода поиска из документации партнёра.'});
});
app.get('/api/track/:id',async(req,res)=>{
 if(!configured)return res.status(503).json({message:'Официальный API пока не настроен.'});
 // Expected normalized response: { id, title, artist, streamUrl }.
 // streamUrl must be issued/authorized by the provider for this integration.
 return res.status(501).json({message:'Адаптер ожидает официальную схему получения разрешённого потока.'});
});
app.listen(port,()=>console.log(`VIBE PLAYER server listening on ${port}`));
