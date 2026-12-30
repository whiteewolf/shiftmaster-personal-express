#!/bin/bash
set -eu
cd "$(dirname "$0")"
: "${ANDROID_HOME:?SDK path}" "${KS_PASS:?Signing password}" "${KS_FILE:?Keystore path}"
B=${BUILD_TOOLS:-$ANDROID_HOME/build-tools/35.0.0}
J=$ANDROID_HOME/platforms/android-35/android.jar
[ -f "$J" ] || J=$ANDROID_HOME/android-35/android.jar
out=$(mktemp -d)
trap 'rm -rf "$out"' EXIT
mkdir "$out/classes"
"$B/aapt" package -f -M AndroidManifest.xml -S res -I "$J" -J "$out" -F "$out/base.apk"
if [ -n "${ECJ:-}" ]; then
 java -jar "$ECJ" -1.8 -proc:none -bootclasspath "$J:$B/core-lambda-stubs.jar" -d "$out/classes" Main.java Updates.java "$out/R.java"
else
 javac -source 8 -target 8 -bootclasspath "$J:$B/core-lambda-stubs.jar" -d "$out/classes" Main.java Updates.java "$out/R.java"
fi
"$B/d8" --min-api 29 --lib "$J" --output "$out" "$out"/classes/me/ilieff/shiftos/*.class
(cd "$out"; "$B/aapt" add base.apk classes.dex)
"$B/zipalign" -f 4 "$out/base.apk" "$out/app.apk"
"$B/apksigner" sign --ks "$KS_FILE" --ks-pass env:KS_PASS --v4-signing-enabled false --out ../public/ShiftOS-Companion.apk "$out/app.apk"
"$B/apksigner" verify --verbose ../public/ShiftOS-Companion.apk
