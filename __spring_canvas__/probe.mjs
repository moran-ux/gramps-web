import http from 'node:http'
import {execFile} from 'node:child_process'; import {promisify} from 'node:util'; const execFileP=promisify(execFile)
import fs from 'node:fs'
const tok='eyJhbGciOiJub25lIiwidHlwIjoiSldUIn0.eyJzdWIiOiJkZW1vLXVzZXItaWQiLCJ0cmVlIjoiZGVtby10cmVlIiwiZnJlc2giOnRydWUsImV4cCI6NDEwMjQ0NDgwMCwiaWF0IjoxNzk2ODYwMDAwLCJwZXJtaXNzaW9ucyI6WyJWaWV3UHJpdmF0ZSJdfQ.'
const meta={database:{id:'demo',name:'Example Family Tree',type:'sqlite',schema:'21.0.0',actual_schema:'21',server_side:false},default_person:'I0044',gramps:{version:'6.0.1'},gramps_webapi:{schema:'3.0.0',version:'3.17.0'},locale:{language:'en',description:'English'},object_counts:{people:2},search:{sifts:{available:false},building:false},study:{}}
const s=http.createServer((q,r)=>{r.setHeader('access-control-allow-origin','*');r.setHeader('access-control-allow-headers','*');r.setHeader('access-control-allow-methods','*');r.setHeader('content-type','application/json');
 if(q.method==='OPTIONS'){r.end();return}
 console.error('REQ',q.method,q.url)
 r.end(JSON.stringify(q.url.startsWith('/api/metadata')?meta:q.url.startsWith('/api/trees')?{}:q.url.startsWith('/api/users')?{name:'demo'}:[]))})
await new Promise(res=>s.listen(5555,res))
fs.writeFileSync('__spring_canvas__/probe.html',`<body><pre id=o></pre><script>
localStorage.setItem('access_token','${tok}');localStorage.setItem('access_token_expires','4102444800000');localStorage.setItem('refresh_token','x');
const f=document.createElement('iframe');f.style.width='1300px';f.style.height='800px';f.src='/';document.body.appendChild(f);
function deep(n,d){let t='';if(n.shadowRoot)t+=deep(n.shadowRoot,d);for(const c of n.childNodes){if(c.nodeType===3)t+=c.data.trim()+' ';else if(c.nodeType===1)t+=deep(c,d)}return t}
setTimeout(()=>{const d=f.contentDocument;document.getElementById('o').textContent='DEEP:'+deep(d.body,0).replace(/\\s+/g,' ').slice(0,1500)+' || BODYRECT '+d.body.getBoundingClientRect().height},12000)
</script></body>`)
try{const {stdout:out}=await execFileP('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',['--headless=new','--disable-gpu','--no-sandbox','--virtual-time-budget=20000','--dump-dom','http://localhost:8001/__spring_canvas__/probe.html'],{timeout:40000,encoding:'utf8'});console.log(out.match(/<pre id="o">([\s\S]*?)<\/pre>/)?.[1])}catch(e){console.log('ERR',e.message.slice(0,300))}
s.close();process.exit(0)
