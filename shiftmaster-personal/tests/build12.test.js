'use strict';
const {test}=require('node:test'),a=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8');
test('Build 12 uses Build 11 original frontend, not old v4',()=>{const h=read('public/index.html');a.match(h,/nexus-build11\.css\?v=6011/);a.match(h,/nexus-interface12\.css\?v=6012/);a.match(h,/v6-client\.js\?v=6014/);a.match(read('public/sw.js'),/shiftmaster-nexus-b14-evolution-2060/)});
test('NEXUS Interface 4.0 exposes all 5 modules',()=>{const c=read('public/v6-client.js');for(const t of ['b12Deck','b12Notifications','b12Studio','nx12-calendar-morph','nx12-identity-hero'])a.ok(c.includes(t),t);a.match(c,/calendarView:view/);a.match(c,/\['month','week','agenda','day'\]/)});
test('Profile widget settings and notification status are user scoped',()=>{const s=read('build12.js');a.match(s,/REFERENCES users\(id\) ON DELETE CASCADE/);a.match(s,/WHERE user_id=\?/);a.match(s,/new Set\(a\.map/);a.match(s,/req\.userId/);a.match(s,/state IN \('new','read','archived'\)/)});
test('Original salary, theme and protected shift services survive',()=>{const c=read('public/v6-client.js'),v=read('v6.js'),s=read('server.js');a.match(c,/saveActualSalary/);a.match(c,/applyTheme/);a.match(v,/v6_ui_options/);a.match(s,/nxRestConflict/)});
