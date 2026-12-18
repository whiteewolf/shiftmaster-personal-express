// v4.2.5 — personal leave / sickness estimator (not a payroll or NSSI calculation)
module.exports=({app,db,auth,fail})=>{
 db.exec(`CREATE TABLE IF NOT EXISTS v425_leave_settings(user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,vacation_daily_cents INTEGER NOT NULL DEFAULT 0,sick_employer_daily_cents INTEGER NOT NULL DEFAULT 0,sick_noi_daily_cents INTEGER NOT NULL DEFAULT 0,annual_leave_days INTEGER NOT NULL DEFAULT 20);`);
 const fetch=db.prepare('SELECT vacation_daily_cents,sick_employer_daily_cents,sick_noi_daily_cents,annual_leave_days FROM v425_leave_settings WHERE user_id=?');
 const config=id=>fetch.get(id)||{vacation_daily_cents:0,sick_employer_daily_cents:0,sick_noi_daily_cents:0,annual_leave_days:20};
 const valid=n=>Number.isSafeInteger(n)&&n>=0&&n<=100000000;
 app.get('/api/v425/leave',auth,(req,res)=>{res.set('Cache-Control','no-store');res.json({settings:config(req.userId),absences:db.prepare("SELECT date,kind FROM calendar_absences WHERE user_id=? ORDER BY date").all(req.userId)})});
 app.put('/api/v425/leave/settings',auth,(req,res)=>{
  const {vacation_daily_cents,sick_employer_daily_cents,sick_noi_daily_cents,annual_leave_days}=req.body||{};
  if(![vacation_daily_cents,sick_employer_daily_cents,sick_noi_daily_cents].every(valid)||!Number.isInteger(annual_leave_days)||annual_leave_days<0||annual_leave_days>365)return fail(res,400,'Невалидни стойности.');
  db.prepare('INSERT INTO v425_leave_settings(user_id,vacation_daily_cents,sick_employer_daily_cents,sick_noi_daily_cents,annual_leave_days) VALUES(?,?,?,?,?) ON CONFLICT(user_id) DO UPDATE SET vacation_daily_cents=excluded.vacation_daily_cents,sick_employer_daily_cents=excluded.sick_employer_daily_cents,sick_noi_daily_cents=excluded.sick_noi_daily_cents,annual_leave_days=excluded.annual_leave_days').run(req.userId,vacation_daily_cents,sick_employer_daily_cents,sick_noi_daily_cents,annual_leave_days);
  res.json({ok:true});
 });
};
