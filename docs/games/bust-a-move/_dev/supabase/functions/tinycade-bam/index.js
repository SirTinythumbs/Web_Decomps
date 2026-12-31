import { replay } from './replay.js'

// Public arcade API. Only a validated 1P replay can reach the writer.
const origins = new Set(['https://tinythumbs.blog','https://www.tinythumbs.blog','https://sirtinythumbs.github.io'])
const hex = bytes => Array.from(new Uint8Array(bytes), n=>n.toString(16).padStart(2,'0')).join('')
const validId = value => typeof value==='string' && /^[0-9a-f]{32}$/.test(value)
export async function handler(req) {
  const origin=req.headers.get('origin') || ''
  if(!origins.has(origin) && !/^http:\/\/(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/.test(origin))
    return new Response(null,{status:403})
  const headers={'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Headers':'apikey, content-type',
    'Access-Control-Allow-Methods':'POST, OPTIONS','Access-Control-Max-Age':'7200','Vary':'Origin','Cache-Control':'no-store'}
  const fail=(status,error)=>Response.json({error},{headers,status})
  if(req.method==='OPTIONS')return new Response(null,{status:204,headers})
  if(req.method!=='POST')return fail(405,'Use POST.')
  if(req.headers.get('apikey')!=='sb_publishable_7k9jLOs48Ol6BY0Tf0kxVw_Mjshtm5B')return fail(401,'Invalid site key.')
  if(!req.headers.get('content-type')?.startsWith('application/json'))return fail(415,'Expected JSON.')
  const max=128*1024
  if(+req.headers.get('content-length')>max)return fail(413,'Replay too large.')
  let player,run=null
  try{
    const reader=req.body.getReader(),data=new Uint8Array(max)
    let length=0
    for(;;){
      const {done,value}=await reader.read()
      if(done)break
      if(length+value.length>max){await reader.cancel();return fail(413,'Replay too large.')}
      data.set(value,length);length+=value.length
    }
    const body=JSON.parse(new TextDecoder().decode(data.subarray(0,length)))
    if(!validId(body.player))return fail(400,'Invalid player ID.')
    player=hex(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(body.player)))
    if(body.run!=null){
      const {token,name,score,round}=body.run
      if(!validId(token)||typeof name!=='string'||name!==name.trim()||
        !/^[\p{L}\p{N}][\p{L}\p{N}\p{M} _.'-]{0,15}$/u.test(name))return fail(400,'Invalid score entry.')
      replay(body.run)
      run={token,name,score,round}
    }
  }catch{return fail(400,'Could not verify this run.')}
  try{
    const key=Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')
    const res=await fetch(Deno.env.get('SUPABASE_URL')+'/rest/v1/rpc/tinycade_bam_board',{
      method:'POST',headers:{apikey:key,Authorization:'Bearer '+key,'Content-Type':'application/json'},
      body:JSON.stringify({p_player:player,p_run:run}),signal:AbortSignal.timeout(6000)
    })
    const board=await res.json()
    if(res.ok && Array.isArray(board.entries))return Response.json(board,{headers})
    if(board.message==='Wait before posting')return fail(429,'Please wait five seconds and retry.')
  }catch{}
  return fail(503,'Leaderboard unavailable. Please retry.')
}
if(typeof Deno!=='undefined')Deno.serve(handler)
