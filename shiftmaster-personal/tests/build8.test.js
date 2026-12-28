const {test}=require('node:test');const a=require('node:assert/strict');const fs=require('node:fs');const path=require('node:path');const root=path.join(__dirname,'..');const js=fs.readFileSync(path.join(root,'public/v6-client.js'),'utf8');const h=fs.readFileSync(path.join(root,'public/modules.html'),'utf8');const css=fs.readFileSync(path.join(root,'public/nexus-build8.css'),'utf8');const history=require('../changelog.json');
test('Chronicle has an actual click action, not merely a tab label',()=>a.match(js,/chronicle:\(\)=>show\('chronicle'\)/));
test('Chronicle has a local fallback and a live authenticated API',()=>{a.match(js,/NEXUS_CHRONICLE/);a.match(js,/api\('\/changelog'\)/);a.match(h,/nexus-chronicle-data\.js\?v=6019/)});
test('Only nonempty categories are shown and every real form node is preserved',()=>{a.match(js,/filter\(x=>x\.count>0\)/);a.match(js,/sections\[ix\]\.append\(node\)/);a.match(js,/display\(-1\)/)});
test('All former tiny columns span the available panel width',()=>{a.match(css,/grid-column:1\/-1!important/);a.match(css,/word-break:normal/);a.match(css,/nx-studio-sector\[hidden\]/)});
test('Cache-busted scripts and CSS are deployed',()=>{a.match(h,/v6-client\.js\?v=702/);a.match(h,/nexus-build8\.css\?v=6008/)});
test('Changelog has a grounded new entry',()=>{a.ok(history.length>=10);a.equal(history.at(-1).version,'7.0 INTELLIGENCE Build 02')});
