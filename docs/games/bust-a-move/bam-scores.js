export const apikey='sb_publishable_7k9jLOs48Ol6BY0Tf0kxVw_Mjshtm5B'

const endpoint='https://oarsrcmxwwdxeawkiidq.supabase.co/functions/v1/tinycade-bam'
const identityKey='tinycade.bam.player.v1'
let sessionId
function playerId(){
  // This browser uses this private identifier.
  // Never use a nickname as an identifier or send a key in a URL.
  try{
    const saved=localStorage.getItem(identityKey)
    if(/^[a-f0-9]{32}$/.test(saved))return saved
  }catch{}
  sessionId??=Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('')
  try{localStorage.setItem(identityKey,sessionId)}catch{}
  return sessionId
}

// Only TinyCade opts into first-party score storage. The host supplies no
// player ID to the iframe, and regular third-party embeds stay independent.
function tinyCadeOrigin(){
  if(typeof window==='undefined'||window.parent===window)return null
  const origin=new URLSearchParams(window.location.search).get('tinycade')
  if(origin==='https://tinythumbs.blog'||origin==='https://www.tinythumbs.blog'||
    /^http:\/\/(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/.test(origin))return origin
  return null
}

function hostScores(origin,run){
  return new Promise((resolve,reject)=>{
    const {port1,port2}=new MessageChannel()
    const timer=setTimeout(()=>{
      port1.close()
      reject(Error('TinyCade did not respond. Please retry.'))
    },11000)
    port1.onmessage=({data})=>{
      clearTimeout(timer)
      port1.close()
      if(Array.isArray(data?.entries))resolve(data)
      else reject(Error(data?.error||'Could not load scores.'))
    }
    window.parent.postMessage({type:'tinycade:bam-scores',run},origin,[port2])
  })
}

export async function scores(run=null){
  const origin=tinyCadeOrigin()
  if(origin)return hostScores(origin,run)
  const response=await fetch(endpoint,{method:'POST',cache:'no-store',credentials:'omit',redirect:'error',
    headers:{apikey,'Content-Type':'application/json'},signal:AbortSignal.timeout(9000),
    body:JSON.stringify({player:playerId(),run})})
  const result=await response.json()
  if(!response.ok||!Array.isArray(result.entries))throw Error(result.error||'Could not load scores.')
  return result
}
