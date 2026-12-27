'use strict'
const test=require('node:test'),a=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),os=require('node:os'),Db=require('better-sqlite3'),g=require('../genesis')
test('Genesis backs up existing database before migration, verifies content and runs once',()=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'genesis7-')),db=new Db(path.join(dir,'shiftmaster.sqlite'))
 try{
 db.exec("CREATE TABLE users(id INTEGER PRIMARY KEY,username TEXT,first_name TEXT,last_name TEXT,avatar TEXT,position TEXT);INSERT INTO users(id) VALUES(1);CREATE TABLE shifts(id INTEGER PRIMARY KEY,user_id INTEGER,ends_at TEXT,starts_at TEXT,kind TEXT);INSERT INTO shifts VALUES(2,1,'end','start','night');CREATE TABLE p19(id INTEGER PRIMARY KEY,uid INTEGER,k TEXT);CREATE TABLE calendar_absences(user_id INTEGER,date TEXT,kind TEXT);CREATE TABLE v41_shift_meta(shift_id INTEGER,confirmed_at INTEGER)")
 const pending=g.prepare(db,dir)
 const old=new Db(path.join(dir,'backups',pending.backup),{readonly:true})
 a.equal(old.prepare('SELECT ends_at FROM shifts').get().ends_at,'end');old.close()
 g.mount({app:{get(){},put(){}},pending,db});a.equal(g.prepare(db,dir),undefined)
 a.equal(db.prepare('SELECT count(*) n FROM shifts').get().n,1)
 }finally{db.close();fs.rmSync(dir,{recursive:true,force:true})}
})
test('Primary document only loads the Genesis shell and supported tools',()=>{
 const html=fs.readFileSync(path.join(__dirname,'../public/index.html'),'utf8')
 a.match(html,/genesis\.js/);a.doesNotMatch(html,/v6-client/)
 for(const [,name] of html.matchAll(/(?:href|src)="\/([^"?]+)/g))a.ok(fs.existsSync(path.join(__dirname,'../public',name)))
})
