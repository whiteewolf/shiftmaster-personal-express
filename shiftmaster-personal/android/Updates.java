package me.ilieff.shiftos;
import android.app.*;
import android.content.*;
import android.content.pm.*;
import android.database.*;
import android.net.Uri;
import android.os.*;
import android.provider.Settings;
import android.widget.*;
import java.net.*;
import java.io.*;
import java.util.*;
import java.security.MessageDigest;
import org.json.*;

public final class Updates {
 static final Uri URI=Uri.parse("content://me.ilieff.shiftos.updates/release.apk");
 static final String APK="application/vnd.android.package-archive";
 static final int MAX=100*1024*1024;
 static final Handler ui=new Handler(Looper.getMainLooper());
 static final java.util.concurrent.ExecutorService jobs=java.util.concurrent.Executors.newSingleThreadExecutor();
 static File file(Context c){return new File(c.getCacheDir(),"verified-release.apk");}
 public static class Source extends ContentProvider {
  public boolean onCreate(){return true;}
  public String getType(Uri uri){return URI.equals(uri)?APK:null;}
  public ParcelFileDescriptor openFile(Uri uri,String mode)throws FileNotFoundException{
   if(!URI.equals(uri)||!"r".equals(mode))throw new FileNotFoundException();
   return ParcelFileDescriptor.open(file(getContext()),ParcelFileDescriptor.MODE_READ_ONLY);
  }
  public Cursor query(Uri uri,String[] fields,String filter,String[] args,String sort){
   if(!URI.equals(uri))return null;
   MatrixCursor m=new MatrixCursor(new String[]{"_display_name","_size"});m.addRow(new Object[]{"ShiftOS.apk",file(getContext()).length()});return m;
  }
  public Uri insert(Uri u,ContentValues v){throw new UnsupportedOperationException();}
  public int update(Uri u,ContentValues v,String f,String[] a){throw new UnsupportedOperationException();}
  public int delete(Uri u,String f,String[] a){throw new UnsupportedOperationException();}
 }
 static PackageInfo installed(Context c)throws Exception{return c.getPackageManager().getPackageInfo(c.getPackageName(),PackageManager.GET_SIGNING_CERTIFICATES);}
 static String channel(Context c){return Main.prefs(c).getBoolean("beta",false)?"beta":"stable";}
 static String endpoint(Context c){return Main.host(c)+"/api/companion/releases/"+channel(c);}
 static HttpURLConnection connect(String address)throws Exception{
  URL url=new URL(address);
  if(!"https".equals(url.getProtocol()))throw new IOException();
  HttpURLConnection h=(HttpURLConnection)url.openConnection();h.setInstanceFollowRedirects(false);h.setConnectTimeout(10000);h.setReadTimeout(20000);h.setUseCaches(false);
  if(h.getResponseCode()!=200){h.disconnect();throw new IOException();}return h;
 }
 static JSONObject manifest(String endpoint)throws Exception{
  HttpURLConnection h=connect(endpoint);
  try(InputStream in=h.getInputStream();ByteArrayOutputStream buf=new ByteArrayOutputStream()){
   byte[] b=new byte[4096];int r;while((r=in.read(b))!=-1){if(buf.size()+r>131072)throw new IOException();buf.write(b,0,r);}
   JSONObject j=new JSONObject(buf.toString("UTF-8"));
   if(!"me.ilieff.shiftos".equals(j.getString("package"))||j.getInt("code")<1||j.getInt("minCode")>j.getInt("code"))throw new IOException();
   return j;
  }finally{h.disconnect();}
 }
 static void notifyUpdate(Context c,JSONObject j,boolean required){
  if(!required&&Main.prefs(c).getLong("snooze"+j.optInt("code"),0)>System.currentTimeMillis())return;
  try{
   NotificationManager nm=c.getSystemService(NotificationManager.class);
   nm.createNotificationChannel(new NotificationChannel("updates","Обновления",NotificationManager.IMPORTANCE_DEFAULT));
   nm.notify(77,new Notification.Builder(c,"updates").setSmallIcon(R.drawable.orbit).setContentTitle("SHIFTOS · "+j.optString("version")).setContentText(required?"Изисква се обновяване":"Има нова версия").setAutoCancel(true).setContentIntent(Main.launch(c)).build());
  }catch(Exception ignored){}
 }
 static void background(Main.Island c){
  if(System.currentTimeMillis()-Main.prefs(c).getLong("lastCheck",0)<21600000L)return;
  String ep=endpoint(c);
  jobs.execute(()->{try{
   JSONObject j=manifest(ep);if(!ep.equals(endpoint(c)))return;
   long v=installed(c).getLongVersionCode();boolean must=v<j.getInt("minCode");
   Main.prefs(c).edit().putLong("lastCheck",System.currentTimeMillis()).putBoolean("must",must).apply();
   if(j.getInt("code")>v)notifyUpdate(c,j,must);
   if(must)ui.post(()->c.stopSelf());
  }catch(Exception ignored){}});
 }
 final Main a;final TextView info;final Button install,check,later;final ProgressBar bar;
 JSONObject latest;String base;boolean busy;
 Updates(Main a){
  this.a=a;
  info=a.text("Проверка за обновления…");
  bar=new ProgressBar(a,null,android.R.attr.progressBarStyleHorizontal);bar.setMax(100);a.box.addView(bar);bar.setVisibility(8);
  install=new Button(a);install.setText("Изтегли и обнови");install.setVisibility(8);install.setOnClickListener(v->download());a.box.addView(install);
  later=new Button(a);later.setText("По-късно · 24 часа");later.setVisibility(8);a.box.addView(later);
  later.setOnClickListener(v->{
   if(latest==null||busy)return;
   Main.prefs(a).edit().putLong("snooze"+latest.optInt("code"),System.currentTimeMillis()+86400000L).apply();
   a.getSystemService(NotificationManager.class).cancel(77);
   info.setText("Известията са отложени за 24 часа.");later.setVisibility(8);
  });
  check=new Button(a);check.setText("Провери за обновления");check.setOnClickListener(v->refresh());a.box.addView(check);
  Switch beta=new Switch(a);beta.setText("Beta канал");beta.setChecked(channel(a).equals("beta"));a.box.addView(beta);
  beta.setOnCheckedChangeListener((w,b)->{if(busy){if(b!=channel(a).equals("beta"))w.setChecked(!b);return;}Main.prefs(a).edit().putBoolean("beta",b).apply();refresh();});
  a.btn("История на версиите",v->Main.open(a,"au473"));
  refresh();
 }
 void refresh(){
  if(busy)return;
  final String ep=endpoint(a);base=ep;latest=null;install.setVisibility(8);later.setVisibility(8);info.setText("Проверка · "+channel(a));
  jobs.execute(()->{try{
   JSONObject j=manifest(ep);PackageInfo old=installed(a);long v=old.getLongVersionCode();boolean required=v<j.getInt("minCode"),update=v<j.getInt("code");
   ui.post(()->{
    if(a.isDestroyed()||!ep.equals(endpoint(a)))return;
    Main.prefs(a).edit().putLong("lastCheck",System.currentTimeMillis()).putBoolean("must",required).apply();
    String line="SHIFTOS "+old.versionName+" · "+channel(a);
    if(update){
     latest=j;line+=" → "+j.optString("version")+"\n"+(required?"Задължително обновяване":"Препоръчително обновяване")+"\n"+j.optString("notes");
     later.setVisibility(required?8:0);install.setVisibility(0);notifyUpdate(a,j,required);
     if(required)a.stopService(new Intent(a,Main.Island.class));
    }else {line+=j.optBoolean("fallback")?" · няма по-нова Beta":" · актуална версия";a.getSystemService(NotificationManager.class).cancel(77);}
    info.setText(line);
   });
  }catch(Exception e){ui.post(()->{if(ep.equals(endpoint(a)))info.setText("Няма връзка с Update Center. Провери адреса и опитай отново.");});}});
 }
 void download(){
  if(busy||latest==null)return;
  if(!base.equals(endpoint(a))){refresh();return;}
  if(!a.getPackageManager().canRequestPackageInstalls()){
   new AlertDialog.Builder(a).setTitle("Разрешение от Android").setMessage("Разреши инсталиране от SHIFTOS, после се върни и натисни обновяване отново. Можеш да изключиш разрешението след инсталацията.").setNegativeButton("Отказ",null).setPositiveButton("Настройки",(dialog,k)->{
    try{a.startActivity(new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,Uri.parse("package:"+a.getPackageName())));}catch(Exception e){info.setText("Отвори разрешенията за инсталиране от настройките на телефона.");}
   }).show();return;
  }
  final JSONObject j=latest;final String ep=base;
  busy=true;check.setEnabled(false);install.setEnabled(false);bar.setVisibility(0);bar.setProgress(0);
  jobs.execute(()->{
   File tmp=new File(a.getCacheDir(),"release.part.apk");
   try{
    int size=j.getInt("bytes");if(size<1||size>MAX)throw new IOException();
    MessageDigest sha=MessageDigest.getInstance("SHA-256");int total=0;
    HttpURLConnection conn=connect(ep+"/apk");
    try(InputStream in=conn.getInputStream();FileOutputStream out=new FileOutputStream(tmp)){
     byte[] b=new byte[16384];int n,prev=-1;
     while((n=in.read(b))!=-1){
      total+=n;if(total>size)throw new IOException();sha.update(b,0,n);out.write(b,0,n);
      int pct=(int)(100L*total/size);if(prev!=pct)ui.post(()->{bar.setProgress(pct);info.setText("Изтегляне · "+pct+"%");});prev=pct;
     }
    }finally{conn.disconnect();}
    byte[] digest=sha.digest();StringBuilder hex=new StringBuilder();for(byte b:digest)hex.append(String.format(Locale.US,"%02x",b&255));
    if(total!=size||!hex.toString().equals(j.getString("sha256")))throw new IOException();
    PackageInfo old=installed(a),apk=a.getPackageManager().getPackageArchiveInfo(tmp.getAbsolutePath(),PackageManager.GET_SIGNING_CERTIFICATES);
    if(apk==null||!a.getPackageName().equals(apk.packageName)||apk.getLongVersionCode()!=j.getInt("code")||apk.getLongVersionCode()<=old.getLongVersionCode()||!Arrays.equals(apk.signingInfo.getApkContentsSigners(),old.signingInfo.getApkContentsSigners()))throw new IOException();
    if(!ep.equals(endpoint(a))||!tmp.renameTo(file(a)))throw new IOException();
    ui.post(()->{try{
     if(!a.isDestroyed()&&a.hasWindowFocus())a.startActivity(new Intent(Intent.ACTION_VIEW).setDataAndType(URI,APK).addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION));
     else{info.setText("Върни се в приложението и стартирай обновяването отново.");return;}
     info.setText("Пакетът е проверен. Потвърди в Android.");
    }catch(Exception e){info.setText("Отвори Update Center в сайта за ръчно инсталиране.");}});
   }catch(Exception e){ui.post(()->info.setText("Изтеглянето или проверката на APK е неуспешна. Провери за нова версия."));}
   finally{tmp.delete();ui.post(()->{busy=false;check.setEnabled(true);install.setEnabled(true);bar.setVisibility(8);});}
  });
 }
}
