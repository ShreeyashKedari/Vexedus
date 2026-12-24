import {defineConfig,loadEnv,type Plugin} from 'vite';
import react from '@vitejs/plugin-react';

function liveVoiceProxy(environment:Record<string,string>):Plugin{
  const middleware=(req:any,res:any,next:()=>void)=>{
    const path=(req.url||'').split('?')[0];
    if(path!=='/api/live/status'&&path!=='/api/live/session')return next();
    res.setHeader('Cache-Control','no-store');
    const key=process.env.OPENAI_API_KEY||environment.OPENAI_API_KEY;
    if(req.method==='GET'&&path==='/api/live/status'){res.statusCode=200;res.setHeader('Content-Type','application/json');res.end(JSON.stringify({enabled:Boolean(key)}));return}
    if(req.method!=='POST'||path!=='/api/live/session'){res.statusCode=405;res.end();return}
    const origin=req.headers.origin,host=req.headers.host;
    if(!origin||!host||!['http://','https://'].some(prefix=>origin===`${prefix}${host}`)){res.statusCode=403;res.end(JSON.stringify({error:'Origin rejected'}));return}
    if(!key){res.statusCode=503;res.setHeader('Content-Type','application/json');res.end(JSON.stringify({error:'Live voice is not configured on this server.'}));return}
    let body='';req.on('data',(chunk:Buffer)=>{body+=chunk.toString();if(body.length>70000){res.statusCode=413;res.end(JSON.stringify({error:'Offer too large'}));req.destroy()}});
    req.on('end',async()=>{if(res.writableEnded)return;try{const payload=JSON.parse(body);if(typeof payload.sdp!=='string'||payload.sdp.length<20||payload.sdp.length>64000){res.statusCode=400;res.end(JSON.stringify({error:'Valid SDP offer required'}));return}const stage=Number.isInteger(payload.stage)?Math.max(0,Math.min(4,payload.stage)):0;const guidance=['Orient the learner to the gravity question, spacetime, and the event horizon.','Teach Newtonian escape speed as intuition, with explicit limits near a relativistic horizon.','Teach Schwarzschild radius, spacetime, and gravitational lensing as a labelled visual approximation.','Teach stationary Schwarzschild clock-rate comparisons and their assumptions.','Explain the classical singularity prediction, geodesic incompleteness, and unresolved quantum gravity.'][stage];const session={type:'realtime',model:process.env.OPENAI_LIVE_MODEL||environment.OPENAI_LIVE_MODEL||'gpt-realtime-2.1',instructions:`You are the VEXEDUS science instructor. Be warm, clear, concise, scientifically careful, and answer the learner's spoken questions. Current lesson: ${guidance} Never present this app's lensing as a full ray-tracing solution.`,audio:{output:{voice:'marin'}}};const form=new FormData();form.set('sdp',payload.sdp);form.set('session',JSON.stringify(session));const upstream=await fetch('https://api.openai.com/v1/realtime/calls',{method:'POST',headers:{Authorization:`Bearer ${key}`,'OpenAI-Safety-Identifier':'vexedus-local-explorer'},body:form});const answer=await upstream.text();if(!upstream.ok){res.statusCode=502;res.setHeader('Content-Type','application/json');res.end(JSON.stringify({error:'The live voice provider rejected the session request.'}));return}res.statusCode=upstream.status;res.setHeader('Content-Type','application/sdp');res.end(answer)}catch{if(!res.writableEnded){res.statusCode=502;res.setHeader('Content-Type','application/json');res.end(JSON.stringify({error:'Could not create a live voice session.'}))}}});
  };
  return {name:'vexedus-live-voice-proxy',configureServer(server){server.middlewares.use(middleware)},configurePreviewServer(server){server.middlewares.use(middleware)}};
}
export default defineConfig(({mode})=>({base:process.env.GITHUB_ACTIONS==='true'?'/Vexedus/':'/',plugins:[react(),liveVoiceProxy(loadEnv(mode,process.cwd(),''))]}));
