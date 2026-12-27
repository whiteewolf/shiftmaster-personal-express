const test=require('node:test'),assert=require('node:assert/strict')
const src=require('node:fs').readFileSync(require.resolve('../public/p19.js'),'utf8')
const fields={doo:8.38,upf:2.2,health:3.2,tax:10}
const {calc,inverse}=require('node:vm').runInNewContext(src.slice(src.indexOf('function calc('),src.indexOf('function syncNet('))+';({calc,inverse})',{R:x=>Math.round((x+1e-9)*100)/100,num:k=>fields[k]||0,v:k=>fields[k]??''})
test('Net to gross matches rounded payslip and rejects incompatible supplements',()=>{
 assert.equal(inverse(1315),1694.63)
 assert.equal(inverse(1315,2000),null)
 for(const target of [0,0.01,72,1080,1315,1317.8,1335,1600.99])assert.equal(calc(inverse(target)).net,target)
 fields.base=1200
 assert.equal(calc(inverse(1315)).net,1315)
})
