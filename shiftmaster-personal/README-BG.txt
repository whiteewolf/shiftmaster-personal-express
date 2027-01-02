За SHIFTOS 8.1 AETHER прочети README-AETHER-BG.md. По-долу е историята на версиите.

SHIFTOS 8 · За текущата версия прочети README-PHANTOM-BG.md. По-долу са предишните инструкции.

# SHIFTOS 7.0 SUPERNOVA • Build 06

Първо отвори README-UPDATE-CENTER-BG.md за деплой и обновяване на Companion.

## Предходно издание

# SHIFTOS 7.0 SUPERNOVA • Build 05

Виж README-SUPERNOVA-BG.md за инсталиране и настройка на APK.

## Архивни указания

ShiftMaster v5.2.1 — Public Status Integration for ilieff.me

Този малък ZIP е САМО за ShiftMaster.
1. Направи архив/backup на текущия ShiftMaster.
2. Замени server.js с този от пакета (съвместим с v5.2.1 Feature Visual).
3. git add server.js && git commit -m "Expose ShiftMaster public status" && git push
4. Посети https://shift.ilieff.me/api/public-status — трябва да виждаш JSON със status, locked, title, updated.
5. В ilieff.me/control за ShiftMaster избери „Автоматично от приложението“ и запази.

Статусът и заключването се взимат от Incident Center, а не се поддържат втори път. Това е публична крайна точка без лични данни.

Не качвай този server.js в проекта ilieff.me.
