# Änderungsprotokoll

[English](CHANGELOG.md) · **Deutsch**

Die drei Teile gehören zusammen. Erst BMS flashen, dann Control, dann Micro. Neueste Version zuerst.

## 28.12.2026: BMS 703, Control 903, Micro 803

### Control 903

- **Geändert am 30.12.2026:** Die netzunabhängige Ladequelle (48022) lässt sich nur noch ohne Netz am Stecker
  einschalten (sonst Exception 6), wie bisher schon beim Ausschalten. 903 wurde dafür neu gebaut: Wer sie früher
  erzeugt hat, erzeugt und flasht die Control neu.
- Die PV-Leistung ist ab Werk auf 2800 W begrenzt (48008, bis 4000 W einstellbar). Ein selbst geschriebener Wert bleibt
  erhalten. 903 wurde dafür neu gebaut: Wer die erste 903 geflasht hat, hat weiter 4000 W als Standard und flasht die
  Control neu oder schreibt 48008 = 2800.
- Ladegrenze je Pack sowie Tage und Zyklen, seit jedes Pack zuletzt voll war.
- Auswahl der Packs für eine Kalibrierungsladung, optionale Balancing-Haltephase am Ende und eine Schreibsperre,
  solange die Kalibrierung läuft.
- Eine netzunabhängige Ladequelle mit eigener Ladeleistung. Solange sie an ist, wird nichts in den Netzstecker
  eingespeist.
- Eine Balancing-Maske, die zeigt, welche Packs balancieren (20045).
- Die Modbus-Zeitpläne bleiben nach einem Neustart erhalten.
- Das EEPROM wird nur noch beschrieben, wenn sich ein Wert ändert.
- Ein Erkennungsblock (20900–20915), der der Software Projekt, Build und Funktionen nennt, inklusive „cloudfrei“.
- Nicht belegte Register antworten mit Exception 2 statt mit 0.
- 48007 ist nur lesbar, und 48010 lehnt Werte außerhalb der Lade- und Entladegrenze ab, statt sie zu begrenzen.

### BMS 703

- Das ruhende Pack wechselt durch.
- Das BMS meldet, wenn es balanciert.
- Die hohen Zellen werden nach dem Vollladen weiter balanciert.
- Eine Ladegrenze je Pack.
- Experimentell und ab Werk aus: Balancing bei leeren, ruhenden Packs (48025). Eine Wirkung ist noch nicht belegt.

### Micro 803

- Das EEPROM wird nur noch beschrieben, wenn sich ein Wert ändert.
- Bei eingeschalteter netzunabhängiger Ladequelle wird eine Netzfrequenz bis 53 Hz akzeptiert (für Generatoren). An
  einem echten Generator noch nicht erprobt.

## 16.12.2026: BMS 702, Control 902, Micro 802

Erste veröffentlichte Version.
