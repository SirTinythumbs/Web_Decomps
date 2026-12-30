import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'

import {replay} from '../supabase/functions/tinycade-bam/replay.js'
import {handler} from '../supabase/functions/tinycade-bam/index.js'
import {apikey} from '../docs/bam-scores.js'

const run={score:30930,round:2,rounds:[
  {shots:[64,69,73,66,66,54,50],pressure:4,frames:362},
  {shots:[64,64,64,64,64,64],pressure:4,frames:102}
]}
test('the embed has a valid inline script hash and its leaderboard client',()=>{
  const html=readFileSync(new URL('../docs/index.html',import.meta.url),'utf8').replaceAll('\r\n','\n')
  const hash=createHash('sha256').update(html.split('<script>')[1].split('</script>')[0]).digest('base64')
  assert.ok(html.includes("'sha256-"+hash+"'"))
  assert.ok(html.includes('bam-scores.js'))
})
test('shared board replays the winning round and terminal loss and rejects a changed score',()=>{
  assert.equal(replay(run),30930)
  assert.throws(()=>replay({...run,score:99999990}))
  assert.throws(()=>replay({...run,rounds:[]}))
})
test('the public endpoint rejects invalid submissions before storage',async()=>{
  const post=(origin,score)=>handler(new Request('https://example.org/',{
    method:'POST',headers:{origin,apikey,'Content-Type':'application/json'},
    body:JSON.stringify({player:'0'.repeat(32),run:{...run,name:'Fox',token:'1'.repeat(32),score}})
  }))
  assert.equal((await post('https://example.org',run.score)).status,403)
  assert.equal((await post('https://tinythumbs.blog',run.score+10)).status,400)
})
