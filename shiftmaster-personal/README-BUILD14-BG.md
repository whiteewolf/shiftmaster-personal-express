# ShiftMaster 6.0 NEXUS — Build 14 EVOLUTION 2060

**База: само официалния архив Build 13.1 BEYOND NAV FIX (с всички стари NEXUS модули).** Пълен update, не patch върху v4.

## Съдържание

Нов раздел **EVOLUTION** (в голямото NEXUS меню и в Command Deck), осем модула:

1. **Времева линия:** Shift Forecast Timeline 7/14/30, Rest Compliance сигнали, предложения за корекция, Collision Radar, Schedule Snapshots, Difference Viewer, връзка към Shift Confirmation Center.
2. **Почивки и защита:** Rest Compliance Center, Free Day Protector (използва съществуващия календар), Pattern Detector, Fatigue Warning 2.0, Smart Month Review.
3. **Нощни и ритъм:** Night Shift Intelligence, Monthly Shift DNA, Work Rhythm, Night Shift history, Team Coverage Matrix (админ).
4. **Лично:** Shift Memory Book, Recovery Checkpoint, лични цели, серии, Work-Life Balance, Welcome, Anniversary, Bookmarks, Records, Mood Trends, вътрешен Notification Digest, календарни цветове и Privacy Mode.
5. **Focus 2060 (#29):** непрекъснато въртящи се орбити, фонова сканираща светлина, жив часовник, скорост 0.5x/1x/1.5x/2x и fullscreen. Настройка за спиране на анимациите и CSS `prefers-reduced-motion`.
6. **Календар:** снимки на графика, сравнителен преглед, Rest Window Visualizer, преки пътища към съществуващия календар.
7. **Екип:** Team Coverage Matrix (админ), лични предложения за размяна/промяна, Team Presence Wall.
8. **Owner Core (администратори):** диагностика на базата, Integrity Watchdog, Admin Preview на роли и акаунти без имперсонация, Feature Rollout конфигурация, Permission Matrix конфигурация, Maintenance Scheduler конфигурация, собствен Audit Trail за EVOLUTION и Owner Command Deck.
9. **NEXUS Live Island:** сгъваем плаващ минипанел за състоянието и следващата смяна, мобилно безопасно отместване над dock-а.

## Точно какво е функционално / ограничения

- Shift Forecast, Rest Compliance, Night Intelligence, Month DNA, Work Rhythm, Collision Radar, Rest Visualizer и Watchdog анализират реални записани смени.
- Личните записи, предпочитанията и Schedule Snapshots се пазят по акаунти в SQLite. Snapshots служат за **сравнение**, не за автоматично възстановяване на целия график.
- Shift Suggestions и Fatigue Warnings са ориентиращи, без автоматична редакция на смени или медицински претенции.
- Shift Confirmation Center, Free Day Protector, личните Bookmarks, Profile/Anniversary, Personal Records и Mood Trends отварят *съществуващите функционални NEXUS модули* — не се дублират.
- Team Coverage / Presence е видима само на администратор; показва график, не реално отчитане на присъствие.
- Заявките в Team секцията са **лично записани предложения**; не се изпращат към управител и нямат workflow за одобрение. Това изисква отделен backend workflow.
- Feature Rollout Manager, Permission Matrix и Maintenance Scheduler **записват админ конфигурация и лог на промените**, но **не променят съществуващата авторизация, не ограничават реално достъпа и не пускат автоматично maintenance**. Реално прилагане трябва да бъде разработено отделно и тествано за всяка роля. Сегашните съществуващи проверки за права остават.
- Calendar Color Rules запазва лична цветова палитра в EVOLUTION, но не презаписва цветовете на стария основен календар.
- Notification Digest управлява настройка и отваря съществуващия Notification Hub; не добавя нов Web Push scheduler.

## Инсталиране

1. Архивирай проекта и SQLite от Railway Volume; ако си направил промени след Build 13.1, първо запази копие и сравни.
2. Разархивирай **върху Build 13.1** с Replace All, без да триеш `data/`, `.env`, Railway Volume или базата.
3. `git add . && git commit -m "NEXUS Build 14 EVOLUTION 2060" && git push`.
4. Изчакай Railway deployment да приключи според интерфейса му; обнови PWA за новите `?v=6014` assets.
5. Провери BEYOND, EVOLUTION, Focus, календар, реална заплата, Theme Engine, меню и администраторски достъп.

## Проверки

`npm run check` и `npm test` за синтаксис и структурни проверки. Без реален Railway deployment или тест на физически телефон в тази среда. **Не заменяй работещ production без резервно копие.**
