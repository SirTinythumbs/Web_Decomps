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

export async function scores(run=null){
  const response=await fetch(endpoint,{method:'POST',cache:'no-store',credentials:'omit',redirect:'error',
    headers:{apikey,'Content-Type':'application/json'},signal:AbortSignal.timeout(9000),
    body:JSON.stringify({player:playerId(),run})})
  const result=await response.json()
  if(!response.ok||!Array.isArray(result.entries))throw Error(result.error||'Could not load scores.')
  return result
}
