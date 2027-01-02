За SHIFTOS 8.1 AETHER прочети README-AETHER-BG.md. По-долу е историята на версиите.

SHIFTOS 8 · За текущата версия прочети README-PHANTOM-BG.md. По-долу са предишните инструкции.

# SHIFTOS 7.0 SUPERNOVA • Build 06

Първо отвори README-UPDATE-CENTER-BG.md за деплой и обновяване на Companion.

## Предходно издание

# SHIFTOS 7.0 SUPERNOVA • Build 05

Виж README-SUPERNOVA-BG.md за инсталиране и настройка на APK.

## Архивни указания

# SHIFTOS 7.0 ECLIPSE · Build 01

[Отвори ръководството за GENESIS](README-GENESIS-BG.md)

## Архивни ръководства

# SHIFTOS 6.0 Build 20 · [Ръководство](README-BUILD20-BG.md) · [Finance](FINANCE-BRIDGE.md)

## Предишни версии

# SHIFTOS 6.0 Build 19 · [Текущо ръководство](README-BUILD19-BG.md)

## Архив на предишните инструкции

> Актуална версия: **SHIFTOS 6.0 Build 17 INFINITY GALAXY**. Прочети [README-BUILD17-BG.md](README-BUILD17-BG.md) преди инсталация.

> Актуална версия: **SHIFTOS 6.0 Build 16 QUANTUM ULTRA**. Прочети [README-BUILD16-BG.md](README-BUILD16-BG.md) преди инсталация.

# ShiftMaster 6.0 NEXUS — Build 14 EVOLUTION 2060

Това е **пълен архив**, надграден директно от Build 13.1 BEYOND Navigation Fix. Новите подробности и ограничения са в `README-BUILD14-BG.md`. Съхранявай Railway Volume, `data/` и `.env`.

## ВАЖНО: Последен Build 13 BEYOND

Виж `README-BUILD13-BG.md` за новите функции, мобилния scroll fix, миграциите и безопасен deployment.

# ShiftMaster 6.0 — NEXUS Build 7: Interface Reconstruction

Разархивирайте върху текущата папка с Replace All, без да изтривате `data/`, `.env` или Railway Volume. Архивът **не съдържа .sqlite база**.

## Какво се променя
- Chronicle е самостоятелен NEXUS екран, който зарежда `/api/v6/changelog` директно. Има търсене, филтри, разгъващи се версии и последна публикация.
- Работни инструменти, Профил, Intelligence и Admin Core вече имат реално пренаредени DOM модули в тематични панели. Съществуващите форми и обработчици се запазват; не се клонират, за да не се губят обработчици на събития.
- Нов CSS `public/nexus-reconstruction.css` с адаптивни колони, sticky tab управление и индивидуален визуален език.

## Локален тест
```bash
npm install
npm test
npm start
```
Отворете localhost и натиснете Ctrl+Shift+R. Пробвайте Chronicle, Profile, Admin, Intelligence и съществуващия календар.

## Честни граници
Това е завършен пакет за **исканата преработка на страниците и Chronicle**, а не реализация на всички предварително планирани допълнителни функции на 6.0. Статичните проверки не гарантират работа с конкретната продукционна база; първо тествайте с копие.
