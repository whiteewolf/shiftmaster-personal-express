'use strict'
const fs=require('node:fs'),path=require('node:path')
const protectedTables=['users','admins','shifts','personal_salary','settings','p19','p19_switch','abs20','calendar_absences','v41_shift_meta']
const counts=db=>Object.fromEntries(protectedTables.filter(k=>db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name=?").get(k)).map(k=>[k,db.prepare('SELECT count(*) n FROM '+k).get().n]))
function check(db){if(db.pragma('quick_check',{simple:true})!=='ok')throw Error('SQLite integrity check failed')}
exports.prepare=(db,dir)=>{
 if(db.prepare("SELECT 1 FROM sqlite_master WHERE name='genesis_migrations'").get()&&db.prepare('SELECT 1 FROM genesis_migrations WHERE version=7').get())return
 check(db)
 const before=counts(db)
 let backup=null
 if('users' in before){
 const folder=path.join(dir,'backups');fs.mkdirSync(folder,{recursive:true})
 backup='pre-genesis-'+Date.now()+'.sqlite'
 const dest=path.join(folder,backup)
 db.prepare('VACUUM INTO ?').run(dest)
 fs.chmodSync(dest,0o600)
 const copy=new db.constructor(dest,{readonly:true,fileMustExist:true})
 try{check(copy);if(JSON.stringify(counts(copy))!==JSON.stringify(before))throw Error('Backup verification failed')}finally{copy.close()}
 }
 return {before,backup}
}
exports.mount=({db,app,auth,requireAdmin,isAdmin,fail,pending})=>{
 if(pending)db.transaction(()=>{
 const after=counts(db)
 check(db)
 for(const [t,n] of Object.entries(pending.before))if(after[t]!==n)throw Error('Migration count mismatch: '+t)
 db.exec(`CREATE TABLE IF NOT EXISTS genesis_migrations(version INTEGER PRIMARY KEY,stamp INTEGER,report TEXT);
 CREATE TABLE IF NOT EXISTS genesis_layout(user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,data TEXT NOT NULL);
 CREATE INDEX IF NOT EXISTS genesis_payslip ON p19(uid,k,id DESC);
 CREATE INDEX IF NOT EXISTS genesis_end ON shifts(user_id,ends_at)`)
 db.prepare('INSERT INTO genesis_migrations VALUES(7,?,?)').run(Date.now(),JSON.stringify({...pending,after}))
 })()
 const layout=db.prepare('SELECT data FROM genesis_layout WHERE user_id=?')
 const upsert=db.prepare('INSERT OR REPLACE INTO genesis_layout VALUES(?,?)')
 const profile=db.prepare('SELECT id,username,first_name,last_name,avatar,position FROM users WHERE id=?')
 app.get('/api/g7/migration',auth,requireAdmin,(q,r)=>{
 const {stamp,report}=db.prepare('SELECT * FROM genesis_migrations WHERE version=7').get()
 r.set('Cache-Control','private,no-store').json({stamp,...JSON.parse(report)})})
 app.put('/api/g7/layout',auth,(q,r)=>{
 const {hidden=[],accent,oled,reduce,shortcuts=[]}=q.body||{}
 if(!['mint','ice','iris','gold'].includes(accent)||![hidden,shortcuts].every(x=>Array.isArray(x)&&x.length<=100&&x.every(t=>typeof t==='string'&&/^[a-zA-Z0-9_-]{1,48}$/.test(t))))return fail(r,400,'Невалиден изглед')
 upsert.run(q.userId,JSON.stringify({hidden,accent,oled:!!oled,reduce:!!reduce,shortcuts}));r.json({ok:true})})
 const confirmed=db.prepare('SELECT m.shift_id FROM v41_shift_meta m JOIN shifts s ON s.id=m.shift_id WHERE s.user_id=? AND m.confirmed_at IS NOT NULL AND substr(s.starts_at,1,7)=?')
 const upcoming=db.prepare("SELECT id,starts_at,ends_at,kind FROM shifts WHERE user_id=? AND ends_at>datetime('now','localtime') AND replace(ends_at,'T',' ')>datetime('now','localtime') ORDER BY starts_at LIMIT 3")
 const week=db.prepare("SELECT substr(starts_at,1,10) AS date,kind FROM shifts WHERE user_id=? AND starts_at BETWEEN date('now','localtime','-7 day') AND date('now','localtime','+8 day') UNION ALL SELECT date,kind FROM calendar_absences WHERE user_id=? AND date BETWEEN date('now','localtime','-7 day') AND date('now','localtime','+8 day')")
 const days=db.prepare('SELECT date,kind FROM calendar_absences WHERE user_id=? AND substr(date,1,7)=?')
 app.get('/api/g7/context',auth,(q,r)=>{
 const m=q.query.month,u=q.userId
 if(typeof m!=='string'||!/^20\d\d-(0[1-9]|1[0-2])$/.test(m))return fail(r,400,'Невалиден период')
 r.set('Cache-Control','private,no-store').json({me:{...profile.get(u),is_owner:u===Number(process.env.ADMIN_USER_ID),is_admin:isAdmin(u)},layout:JSON.parse(layout.get(u)?.data||'null'),confirmed:confirmed.all(u,m).map(x=>x.shift_id),days:days.all(u,m),week:week.all(u,u),upcoming:upcoming.all(u),rates:db.prepare('SELECT hourly_rate,night_credit,holiday_mode,holiday_value,reminder_minutes FROM settings WHERE user_id=?').get(u),salaries:db.prepare('SELECT month,cents FROM personal_salary WHERE user_id=? ORDER BY month DESC').all(u)})
 })
}
