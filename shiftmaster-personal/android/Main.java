package me.ilieff.shiftos;
import android.app.*;
import android.appwidget.*;
import android.content.*;
import android.graphics.*;
import android.graphics.drawable.*;
import android.hardware.biometrics.*;
import android.net.Uri;
import android.os.*;
import android.provider.Settings;
import android.view.*;
import android.widget.*;
import org.json.*;
import java.util.*;
import java.net.*;
import java.io.*;
public class Main extends Activity {
 static SharedPreferences prefs(Context c){return c.getSharedPreferences("shift",0);}
 static String host(Context c){return prefs(c).getString("host","https://shift.ilieff.me");}
 static void open(Context c,String k){c.startActivity(new Intent(Intent.ACTION_VIEW,Uri.parse(host(c)+"/?open="+k)).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK));}
 static JSONObject cache(Context c){try{return new JSONObject(prefs(c).getString("cache","{}"));}catch(Exception e){return new JSONObject();}}
 static JSONObject setting(JSONObject a,int n){JSONObject m=a.optJSONObject("settings");JSONObject v=m==null?null:m.optJSONObject(""+n);return v==null?new JSONObject():v;}
 static boolean on(JSONObject a,int n){return a.has("settings")&&a.optJSONObject("settings").has(""+n)&&setting(a,n).optBoolean("enabled",true);}
 static int bounded(JSONObject a,String k,int d,int lo,int hi){return Math.max(lo,Math.min(hi,a.optInt(k,d)));}
 static int color(JSONObject a){try{return Color.parseColor(setting(a,432).optString("color","#82FFE0"));}catch(Exception e){return Color.CYAN;}}
 static String span(long ms){long s=Math.max(0,ms/1000);return String.format(Locale.US,"%02d:%02d:%02d",s/3600,s/60%60,s%60);}
 static String label(JSONObject a,int mode){
 long t=System.currentTimeMillis(),s=a.optLong("start"),e=a.optLong("end");
 if(!a.has("settings"))return "Свържи със сайта";
 if(!on(a,293))return "SHIFTOS";
 if(s==0)return "Почивка";
 if(s>t)return "След "+span(s-t);
 if(mode==1)return "Работа · "+span((a.optBoolean("paused")?a.optLong("sync"):t)-s-a.optLong("rest"));
 if(mode==2)return new java.text.SimpleDateFormat("HH:mm",Locale.US).format(new Date(s))+" – "+(e==0?"?":new java.text.SimpleDateFormat("HH:mm",Locale.US).format(new Date(e)));
 if(e==0)return "⏱ "+span(t-s);
 if(e<=t)return a.optBoolean("clock")&&on(a,298)?"Приключи работа":"Край";
 return (on(a,440)?(a.optBoolean("paused")?"Ⅱ ":e-t<1800000?"◴ ":a.optBoolean("night")?"☾ ":"☀ "):"")+span(e-t);
 }
 LinearLayout box;
 EditText field(String s){EditText e=new EditText(this);e.setSingleLine();e.setText(s);box.addView(e);return e;}
 TextView text(String s){TextView v=new TextView(this);v.setTextColor(0xff83ffe0);v.setTextSize(18);v.setPadding(0,18,0,18);v.setText(s);box.addView(v);return v;}
 void btn(String s,View.OnClickListener f){Button b=new Button(this);b.setText(s);b.setOnClickListener(f);box.addView(b);}
 public void onCreate(Bundle b){super.onCreate(b);getWindow().addFlags(WindowManager.LayoutParams.FLAG_SECURE);
 if(prefs(this).getBoolean("lock",false)){
 new BiometricPrompt.Builder(this).setTitle("SHIFTOS Companion").setDeviceCredentialAllowed(true).build().authenticate(new CancellationSignal(),getMainExecutor(),new BiometricPrompt.AuthenticationCallback(){public void onAuthenticationSucceeded(BiometricPrompt.AuthenticationResult a){show();} public void onAuthenticationError(int code,CharSequence msg){finish();}});
 }else show();}
 public void onStop(){super.onStop();if(prefs(this).getBoolean("lock",false))finish();}
 void show(){
 String action=getIntent().getAction();
 if(("clock".equals(action)||"schedule".equals(action))&&on(cache(this),305)){open(this,"clock".equals(action)?"au211":"schedule");finish();return;}
 ScrollView scroll=new ScrollView(this);scroll.setBackgroundColor(0xff080e1a);box=new LinearLayout(this);box.setOrientation(1);box.setPadding(42,120,42,110);scroll.addView(box);setContentView(scroll);
 text("✦   S H I F T O S    /    06").setTextSize(23);TextView status=text("SUPERNOVA");Updates updates=new Updates(this);text("Адрес на твоя сайт");EditText url=field(host(this));text("Код от Companion Control Center");EditText token=field("");token.setInputType(129);token.setHint(prefs(this).contains("key")?"Сдвоено · остави празно":"Постави кода");
 btn("1   Разреши показване отгоре",v->startActivity(new Intent(Settings.ACTION_MANAGE_OVERLAY_PERMISSION,Uri.parse("package:"+getPackageName()))));
 btn("2   Свържи и стартирай",v->{
 String h=url.getText().toString().trim().replaceAll("/+$",""),k=token.getText().toString().trim();
 if(!h.matches("https://[a-zA-Z0-9.-]+(:[0-9]+)?")||(!h.equals(host(this))||!k.isEmpty()||!prefs(this).contains("key"))&&!k.matches("[0-9a-f]{64}")){Toast.makeText(this,"Провери HTTPS адреса и кода",1).show();return;}
 if(!k.isEmpty()){stopService(new Intent(this,Island.class));prefs(this).edit().putString("host",h).putString("key",k).remove("cache").apply();token.setText("");}
 updates.refresh();if(prefs(this).getBoolean("must",false)){Toast.makeText(this,"Първо обнови приложението",1).show();return;}startForegroundService(new Intent(this,Island.class));
 if(Build.VERSION.SDK_INT>=33&&checkSelfPermission("android.permission.POST_NOTIFICATIONS")!=0)requestPermissions(new String[]{"android.permission.POST_NOTIFICATIONS"},7);
 });
 btn("Отвори SHIFTOS",v->open(this,"home"));
 btn("Стоп",v->stopService(new Intent(this,Island.class)));
 btn("Защита на Companion · биометрия / PIN",v->{if(!on(cache(this),438)||!getSystemService(KeyguardManager.class).isDeviceSecure()){Toast.makeText(this,"Свържи телефона и активирай заключване на устройството",1).show();return;}boolean lock=!prefs(this).getBoolean("lock",false);prefs(this).edit().putBoolean("lock",lock).apply();Toast.makeText(this,lock?"Включено":"Изключено",0).show();});
 btn("Забрави устройството",v->{stopService(new Intent(this,Island.class));prefs(this).edit().clear().apply();widget(this);finish();});
 text("Настрой позиция, размер, жестове и уиджет от сайта. Докосни капсулата за подробности. Задръж, за да отвориш отчитането.");
 status.post(new Runnable(){public void run(){if(isDestroyed()||!status.isAttachedToWindow())return;JSONObject a=cache(Main.this);boolean charging=getSystemService(BatteryManager.class).isCharging()&&on(a,439);status.setTextSize(charging?34:20);status.setText((charging?android.text.format.DateFormat.format("HH:mm",System.currentTimeMillis())+" ⚡\n":"")+label(a,0)+"\n"+prefs(Main.this).getString("info",""));status.postDelayed(this,1000);}});
 }
 static PendingIntent launch(Context c){return PendingIntent.getActivity(c,0,new Intent(c,Main.class),PendingIntent.FLAG_IMMUTABLE);}
 static void widget(Context c){
 JSONObject a=cache(c);RemoteViews v=new RemoteViews(c.getPackageName(),R.layout.widget);
 v.setTextViewText(R.id.status,on(a,364)?"SHIFTOS · "+android.text.format.DateFormat.format("HH:mm",a.optLong("sync"))+"\n"+label(a,bounded(setting(a,435),"mode",2,0,2)):"SHIFTOS");
 v.setTextViewTextSize(R.id.status,2,bounded(setting(a,435),"size",16,11,26));v.setTextColor(R.id.status,color(a));v.setInt(R.id.status,"setBackgroundColor",on(a,436)&&setting(a,436).optBoolean("enabled")?0:0xed0d1426);
 v.setOnClickPendingIntent(R.id.status,launch(c));AppWidgetManager.getInstance(c).updateAppWidget(new ComponentName(c,Widget.class),v);}
 public static class Widget extends AppWidgetProvider {public void onUpdate(Context c,AppWidgetManager m,int[] ids){widget(c);}}
 public static class Island extends Service {
 Handler handler=new Handler(Looper.getMainLooper());WindowManager wm;NotificationManager nm;WindowManager.LayoutParams lp;TextView pill;Ring ring;boolean expanded=false,fetching=false;volatile boolean dead=false;int mode=0,ticks=0;long alert=0;
 public IBinder onBind(Intent i){return null;}
 Notification note(String t,String channel){return new Notification.Builder(this,channel).setSmallIcon(R.drawable.orbit).setContentTitle("SHIFTOS").setContentText(t).setContentIntent(launch(this)).setOngoing(channel.equals("live")).setVisibility(Notification.VISIBILITY_SECRET).build();}
 public void onCreate(){super.onCreate();wm=getSystemService(WindowManager.class);nm=getSystemService(NotificationManager.class);
 nm.createNotificationChannel(new NotificationChannel("live","Live Activity",2));nm.createNotificationChannel(new NotificationChannel("end","Край на работа",4));startForeground(75,note("Свързване…","live"));handler.post(loop);}
 void fetch(){if(fetching)return;fetching=true;String key=prefs(this).getString("key",""),url=host(this);new Thread(()->{
 String info="Офлайн · последни данни";String result=null;HttpURLConnection c=null;
 try{c=(HttpURLConnection)new URL(url+"/api/companion").openConnection();c.setInstanceFollowRedirects(false);c.setConnectTimeout(8000);c.setReadTimeout(8000);c.setRequestProperty("Authorization","Bearer "+key);
 if(c.getResponseCode()==403){info="Невалиден код или отказан достъп";result="{}";}
 else if(c.getResponseCode()==200){try(Scanner sc=new Scanner(c.getInputStream(),"UTF-8")){JSONObject data=new JSONObject(sc.useDelimiter("\\A").next());data.put("sync",System.currentTimeMillis());result=data.toString();info="Синхронизирано";}}
 }catch(Exception e){}finally{if(c!=null)c.disconnect();}
 String value=result,msg=info;handler.post(()->{if(dead||!key.equals(prefs(this).getString("key","")))return;fetching=false;SharedPreferences.Editor ed=prefs(this).edit().putString("info",msg);if(value!=null)ed.putString("cache",value);ed.apply();widget(this);if("{}".equals(value))stopSelf();});
 }).start();}
 int dp(int d){return (int)(d*getResources().getDisplayMetrics().density);}
 WindowManager.LayoutParams params(int w,int h,int y){WindowManager.LayoutParams p=new WindowManager.LayoutParams(dp(w),h<0?h:dp(h),2038,WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE|WindowManager.LayoutParams.FLAG_LAYOUT_IN_SCREEN|WindowManager.LayoutParams.FLAG_SECURE,PixelFormat.TRANSLUCENT);p.gravity=Gravity.TOP|Gravity.CENTER_HORIZONTAL;p.layoutInDisplayCutoutMode=3;p.y=dp(y);return p;}
 void remove(){if(pill!=null&&pill.isAttachedToWindow())wm.removeView(pill);if(ring!=null&&ring.isAttachedToWindow())wm.removeView(ring);pill=null;ring=null;}
 class Ring extends View{Paint brush=new Paint(1);Ring(){super(Island.this);brush.setStyle(Paint.Style.STROKE);brush.setStrokeWidth(dp(2));}
 protected void onDraw(Canvas c){JSONObject a=cache(Island.this);long s=a.optLong("start"),e=a.optLong("end");brush.setColor(color(a));if(e>s)c.drawArc(4,4,getWidth()-4,getHeight()-4,-90,360f*Math.min(1,Math.max(0,(System.currentTimeMillis()-s)/(float)(e-s))),false,brush);}}
 void paint(JSONObject a){
 if(!Settings.canDrawOverlays(this)||getSystemService(KeyguardManager.class).isKeyguardLocked()||!on(a,351)||!setting(a,351).optBoolean("enabled")){remove();return;}
 JSONObject style=setting(a,432);
 if(pill==null){pill=new TextView(this);pill.setGravity(Gravity.CENTER);pill.setPadding(dp(8),dp(6),dp(8),dp(6));GradientDrawable bg=new GradientDrawable();bg.setColor(Color.BLACK);bg.setCornerRadius(dp(26));pill.setBackground(bg);
 GestureDetector g=new GestureDetector(this,new GestureDetector.SimpleOnGestureListener(){public boolean onDown(android.view.MotionEvent e){return true;} public boolean onSingleTapUp(android.view.MotionEvent e){if(on(cache(Island.this),434))expanded=!expanded;else open(Island.this,"au211");return true;}public void onLongPress(android.view.MotionEvent e){open(Island.this,"au211");}public boolean onFling(android.view.MotionEvent x,android.view.MotionEvent y,float vx,float vy){if(on(cache(Island.this),433))mode=(mode+1)%3;return true;}});
 pill.setOnTouchListener((v,e)->g.onTouchEvent(e));wm.addView(pill,params(140,-2,40));}
 lp=params(expanded?260:bounded(style,"width",155,105,300),-2,bounded(style,"y",40,0,650));lp.x=dp(bounded(style,"x",0,-120,120));lp.alpha=bounded(style,"opacity",96,40,100)/100f;
 pill.setTextColor(color(a));pill.setTextSize(bounded(style,"size",15,11,23));pill.setText(label(a,mode)+(expanded?"\n"+label(a,2)+"\nЗадръж за SHIFTOS":""));wm.updateViewLayout(pill,lp);
 if(on(a,437)&&setting(a,437).optBoolean("enabled")){if(ring==null){ring=new Ring();WindowManager.LayoutParams r=params(32,32,bounded(setting(a,437),"y",0,0,120));r.flags|=16;r.alpha=.7f;wm.addView(ring,r);}ring.invalidate();}else if(ring!=null){wm.removeView(ring);ring=null;}
 }
 Runnable loop=new Runnable(){public void run(){if(dead)return;JSONObject a=cache(Island.this);
 if(ticks%60==0)fetch();if(ticks%3600==0)Updates.background(Island.this);
 if(ticks%10==0)nm.notify(75,note(label(a,0),"live"));
 long end=a.optLong("end");if(on(a,298)&&a.optBoolean("clock")&&end>0&&end<=System.currentTimeMillis()&&end!=alert){alert=end;nm.notify(76,note("Забравен край на работа","end"));}
 try{paint(a);}catch(RuntimeException e){remove();}ticks++;handler.postDelayed(this,1000);}};
 public void onDestroy(){dead=true;handler.removeCallbacksAndMessages(null);remove();super.onDestroy();}
 }
}
