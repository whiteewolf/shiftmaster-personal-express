# ShiftMaster 6.0 NEXUS Build 10 — Mobile Navigation & Calendar

Основа: предоставеният от потребителя пълен NEXUS Build 9.

- В NEXUS на телефон се скрива дублиращата стара горна лента; добавен е бутон „Изход“ в NEXUS хедъра.
- Навигацията NEXUS и вътрешната навигация не са sticky на тесен екран и не се припокриват при скрол.
- Календарът на мобилен екран вече е с широки, четими клетки и хоризонтално превъртане.
- Днешният ден има ярък златист контур, надпис „ДНЕС“ и aria-current=date. Работи при всеки избран месец, съдържащ днешната дата.
- Запазени са реалните заплати от Build 9 и всички съществуващи API/SQLite таблици.
- Обновен PWA cache key, увеличена версия на v6-client.js и добавен build10 CSS.

Инсталация: backup на съществуващата DB/Volume; разархивирай с Replace All, `git add . && git commit -m "NEXUS Build 10 mobile calendar" && git push`. Не трий Railway Volume или .env.

Проверено: JavaScript syntax, съществуващи Node tests, zip integrity. Не е правен тест на реален телефон/Railway.
