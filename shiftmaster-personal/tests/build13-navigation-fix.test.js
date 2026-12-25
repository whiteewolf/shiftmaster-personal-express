'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'..');
const client=fs.readFileSync(path.join(root,'public/v6-client.js'),'utf8');
const html=fs.readFileSync(path.join(root,'public/index.html'),'utf8');
const sw=fs.readFileSync(path.join(root,'public/sw.js'),'utf8');
test('BEYOND navigation button has an action handler that calls its view',()=>{
 assert.match(client,/\['beyond','✧','BEYOND'\]/);
 assert.match(client,/beyond:\(\)=>show\('beyond'\)/);
 assert.match(client,/beyond:\(\)=>window\.NX13\.open\(\)/);
 assert.match(client,/const fn=actions\[b\.dataset\.action\]/);
});
test('new JS version is loaded and PWA cache is updated',()=>{
 assert.match(html,/v6-client\.js\?v=6014/);
 assert.match(sw,/v6-client\.js\?v=6014/);
 assert.match(sw,/shiftmaster-nexus-b14-evolution-2060/);
});
