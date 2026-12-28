<p><img src="docs/images/readme/de/hero.svg" alt="Dein Speicher. Dein Netzwerk. Custom-Firmware für den Marstek Venus D" width="100%"></p>

[English](README.md) · **Deutsch**

# Marstek Venus D Custom-Firmware: lokal steuern mit Home Assistant und Modbus TCP, ohne Cloud

<p align="center">Gefällt dir das Projekt? Ein Stern hilft anderen Venus-D-Besitzern, es zu finden.</p>
<p align="center">
  <a href="https://sphings79.github.io/marstek-venus-d-custom-firmware/"><img src="docs/images/readme/de/btn_build.svg" width="260" alt="Firmware erzeugen"></a>
  <a href="https://github.com/sphings79/marstek-venus-d-custom-firmware"><img src="docs/images/readme/de/btn_star.svg" width="260" alt="Stern auf GitHub"></a>
  <br>
  <a href="https://buymeacoffee.com/sphings"><img src="docs/images/readme/de/btn_coffee.svg" width="260" alt="Kaffee spendieren"></a>
</p>

<p align="center"><a href="https://github.com/sphings79/marstek-modbus-suite">Modbus Suite für Home Assistant</a> · <a href="CHANGELOG.de.md">Änderungsprotokoll</a> · <a href="docs/DETAILS.de.md">Alle Details</a></p>

> [!WARNING]
> **Nutzung auf eigene Gefahr.** Mit dem Flashen erlischt die Garantie, und **alle Cloud-Funktionen sind weg**
> (keine Marstek-Cloud, kein MQTT, keine Updates von Marstek). Kein Marstek-Projekt. Ein falscher oder abgebrochener
> Flash kann das Gerät unbrauchbar machen.

## Warum umsteigen?

<p align="center">
  <img src="docs/images/readme/de/tile_local.svg" alt="Ohne Cloud" width="32%">
  <img src="docs/images/readme/de/tile_depth.svg" alt="Bis 95 % nutzbar" width="32%">
  <img src="docs/images/readme/de/tile_packs.svg" alt="Jedes Pack im Blick" width="32%">
  <img src="docs/images/readme/de/tile_bms.svg" alt="Ehrlicherer Ladestand" width="32%">
  <img src="docs/images/readme/de/tile_calib.svg" alt="Kalibrieren nach Wahl" width="32%">
  <img src="docs/images/readme/de/tile_source.svg" alt="Laden ohne Netz" width="32%">
  <img src="docs/images/readme/de/tile_surplus.svg" alt="Überschuss clever" width="32%">
  <img src="docs/images/readme/de/tile_plans.svg" alt="Zeitpläne bleiben" width="32%">
  <img src="docs/images/readme/de/tile_modbus.svg" alt="Mehr Modbus" width="32%">
  <img src="docs/images/readme/de/tile_balance.svg" alt="Zell-Balancing" width="32%">
  <img src="docs/images/readme/de/tile_diag.svg" alt="Volle Diagnose" width="32%">
  <img src="docs/images/readme/de/tile_fixes.svg" alt="Fehler behoben" width="32%">
</p>

## Zell-Balancing

<p><img src="docs/images/readme/de/balancing.svg" alt="Zell-Balancing nach dem Vollladen, schematisch" width="100%"></p>

<p><img src="docs/images/readme/de/balancing_parallel.svg" alt="Pack 1 balanciert weiter, während Pack 2 lädt" width="100%"></p>

- **Auch während andere Packs laden:** Ein volles Pack balanciert weiter, obwohl schon das nächste geladen wird. Jedes Pack macht das für sich. Es pausiert, wenn das Pack selbst entlädt oder eine Zelle unter 3,2 V liegt. Über 45 °C, bei einem Fehler oder Neustart bricht es ab.
- **Weiter nach der Vollladung:** Zellen, die beim Laden balanciert wurden, werden danach weiter balanciert, 1 Minute je mV über der kleinsten Zelle, höchstens 6 Stunden.
- **Sichtbar:** Register 20045 und die Modbus Suite zeigen, welches Pack gerade balanciert.
- **Haltephase:** Am Ende der Kalibrierungsladung auf Wunsch 50–200 W weiterladen (48019).
- **Experimentell, ab Werk aus:** Balancing leerer, ruhender Packs (48025). Eine Wirkung ist noch nicht belegt.

## Mehr Modbus: was du damit anstellst

<p align="center">
  <img src="docs/images/readme/de/example_winter.svg" alt="Im Winter Reserve halten" width="49%">
  <img src="docs/images/readme/de/example_gentle.svg" alt="Akkus schonen" width="49%">
  <img src="docs/images/readme/de/example_generator.svg" alt="Vom Generator laden" width="49%">
  <img src="docs/images/readme/de/example_pv.svg" alt="PV begrenzen" width="49%">
  <img src="docs/images/readme/de/example_night.svg" alt="Nachts LED aus" width="49%">
  <img src="docs/images/readme/de/example_calib.svg" alt="Ein Pack kalibrieren" width="49%">
</p>

Alle Werte lassen sich in Home Assistant schalten und automatisieren. [Alle Register ansehen](docs/REGISTERS.de.md)

<p align="center">Überzeugt? In drei Schritten hast du deine Firmware. Und über einen Stern freue ich mich.</p>
<p align="center">
  <a href="https://sphings79.github.io/marstek-venus-d-custom-firmware/"><img src="docs/images/readme/de/btn_build.svg" width="260" alt="Firmware erzeugen"></a>
  <a href="https://github.com/sphings79/marstek-venus-d-custom-firmware"><img src="docs/images/readme/de/btn_star.svg" width="260" alt="Stern auf GitHub"></a>
  <br>
  <a href="https://buymeacoffee.com/sphings"><img src="docs/images/readme/de/btn_coffee.svg" width="260" alt="Kaffee spendieren"></a>
</p>

## Außerdem drin

- Uhr lesen und stellen, LED-Helligkeit, Bluetooth-Sichtbarkeit
- CT-Profil, Offset beim Eigenverbrauch, Regelverhältnis, Parallelbetrieb, Leistungsklasse
- Die ruhenden Packs wechseln sich ab
- Das EEPROM wird nur beschrieben, wenn sich ein Wert ändert
- Ein Erkennungsblock, mit dem die Suite die Funktionen selbst erkennt

## Behobene Fehler und Schwächen der Original-Firmware

### Entladen

- **Vollstes Pack statt Durchschnitt:** Bei mehreren Packs richten sich Entladestopp, Backup-Reserve und die Grenzen der Zeitpläne nach dem vollsten Pack. Vorher stoppte ein fast leeres Pack die anderen mit.
- Die eingestellte Untergrenze gilt auch bei ausgeschaltetem Backup-Ausgang. Vorher nutzte der Wechselrichter dann eine eigene, höhere.
- Das Entladen konnte gesperrt bleiben, nachdem der Backup-Ausgang bei niedrigem Stand abgeschaltet hatte und wiederkam.

### Ladestand, Packs und Balancing

- Balancing beginnt schon ab 0,25 A Ladestrom statt erst über 1 A.
- Bei niedrigem Stand und Leerlauf trug das erste Pack dauerhaft die Standby-Last. Jetzt übernimmt das vollste.
- Der angezeigte Ladestand sank in Ruhe kaum, stieg nie und sprang bei niedriger Zellspannung um mehrere Prozent.
- Die Zwangsladung richtete sich nach einem geschätzten Ladestand statt nach der Zellspannung.

### Modbus und Steuerung

- Lange Modbus-Abfragen (123–125 Register) hängten das Steuerboard auf.
- Negative Werte wurden falsch angezeigt, das Lesen von Register 32103 beendete die Verbindung.
- Modbus-TCP-Fehlerantworten hatten ein falsches Längenfeld.
- Max. Lade- und Entladeleistung lasen nach einem Neustart 0, der max. SoC (44000) ging verloren.
- Die Dauer der Batteriekalibrierung blieb bei etwa 0.
- Die RS485-Steuerung fiel heraus, meist durch den Ruhe-Neustart nach einer Stunde.
- Per Modbus geschriebene Zeitpläne waren nach einem Neustart weg.

## Original gegen Custom

| | Original | Custom-Firmware |
|---|---|---|
| Marstek-Cloud | ja | **entfernt, Bluetooth bleibt** |
| Offline-Endpoint nötig | bei neueren Versionen oft ja | **nein** |
| Entladestopp bei mehreren Packs | nach dem Durchschnitt | **nach dem vollsten Pack** |
| Zwangsladung | nach geschätztem Ladestand | **nach der niedrigsten Zellspannung** |
| Ladestand in Ruhe | sinkt sehr langsam, steigt nie | **folgt dem berechneten Wert** |
| Modbus-Zeitpläne nach Neustart | weg | **bleiben erhalten** |
| Updates von Marstek | ja | **nein** |
| Herstellergarantie | ja | **erlischt** |

## So sieht es in Home Assistant aus

<p><img src="docs/images/readme/de/shot_overview.png" alt="Übersicht in der Marstek Modbus Suite (Beispiel mit vier Packs)" width="100%"></p>
<p align="center"><sub>Übersicht in der Marstek Modbus Suite (Beispiel mit vier Packs)</sub></p>
<p><img src="docs/images/readme/de/shot_cells.png" alt="Zellspannungen je Pack (Beispiel mit vier Packs)" width="100%"></p>
<p align="center"><sub>Zellspannungen je Pack (Beispiel mit vier Packs)</sub></p>
<p><img src="docs/images/readme/de/shot_control.png" alt="Steuern aus Home Assistant, die Felder der Custom-Firmware sind markiert" width="100%"></p>
<p align="center"><sub>Steuern aus Home Assistant, die Felder der Custom-Firmware sind markiert</sub></p>

## In drei Schritten

<p><img src="docs/images/readme/de/steps.svg" alt="Originaldateien laden, auf der Patch-Seite erzeugen, BMS, Control und Micro flashen" width="100%"></p>

Gleiche Eingabe ergibt immer die gleiche Ausgabe, deine Dateien verlassen den Browser nicht. Die Originaldateien liegen im
[Firmware-Archiv](https://github.com/sphings79/marstek-firmware-archiv), geflasht wird mit [Marstek BLE Control](https://sphings-dev.de/marstek/control/), immer alle drei Teile in der Reihenfolge
**BMS → Control → Micro**. Alle Akkupacks brauchen dieselbe BMS-Version. Zurück zum Original geht auf demselben Weg,
die Garantie kommt damit nicht wieder.

| Komponente | Benötigte Originalversion | Wird zu |
|---|---|---|
| BMS | 118 | 703 |
| Control | 149 | 903 |
| Micro | 116 | 803 |

## Das brauchst du

- Marstek Venus D (VNSD). **Nicht** auf Venus A, C oder E flashen.
- [Marstek Modbus Suite](https://github.com/sphings79/marstek-modbus-suite) 4.3.0 oder neuer
- Den Speicher am LAN-Kabel
- **Mehrere Clients?** Der [Modbus Proxy](https://github.com/sphings79/marstek-custom-fw-modbus-proxy) hält als Einziger eine Verbindung zum Speicher. Er merkt sich die Antworten und beantwortet die meisten Abfragen aller Clients aus seinem Cache, damit der Speicher nicht mit Anfragen bombardiert wird.

## Bitte vorher lesen

> [!CAUTION]
> **Brandgefahr bei viel PV-Leistung.** Ab Werk sind 2800 W eingestellt (Modbus-Register 48008). Höher stellen (bis
> 4000 W) ist auf eigene Gefahr: Mit Überschusseinspeisung und vollen 4000 W PV sind Ströme von rund **75 A** möglich.
> **Das ist ungetestet.** Es ist nicht bekannt, ob die Hardware dafür ausgelegt ist. Es können Schäden entstehen, und
> es besteht potenziell Brandgefahr.

- Kein Marstek-Projekt, weder unterstützt noch freigegeben.
- Ein falscher oder abgebrochener Flash kann das Gerät unbrauchbar machen.
- Noch nicht am Gerät belegt sind zum Beispiel die höhere Netzfrequenz am Generator und das Balancing leerer Packs.

## Mehr Details

[Alle Änderungen im Detail, Messwerte und FAQ](docs/DETAILS.de.md) · [Register, Fehlerbehebungen und gespeicherte Einstellungen](docs/REGISTERS.de.md) · [Änderungsprotokoll](CHANGELOG.de.md)

<p align="center">Lass mir bitte einen Stern da, wenn dir das Projekt hilft.</p>
<p align="center">
  <a href="https://sphings79.github.io/marstek-venus-d-custom-firmware/"><img src="docs/images/readme/de/btn_build.svg" width="260" alt="Firmware erzeugen"></a>
  <a href="https://github.com/sphings79/marstek-venus-d-custom-firmware"><img src="docs/images/readme/de/btn_star.svg" width="260" alt="Stern auf GitHub"></a>
  <br>
  <a href="https://buymeacoffee.com/sphings"><img src="docs/images/readme/de/btn_coffee.svg" width="260" alt="Kaffee spendieren"></a>
</p>

## Unterstützen

Wenn dir das Projekt hilft, freue ich mich über einen [Stern auf GitHub](https://github.com/sphings79/marstek-venus-d-custom-firmware), oder du
[spendierst mir einen Kaffee](https://buymeacoffee.com/sphings).

<a href="https://buymeacoffee.com/sphings"><img src="https://img.shields.io/badge/Buy%20me%20a%20coffee-sphings-FFC107?style=for-the-badge&logo=buymeacoffee&logoColor=black" alt="Buy me a coffee"></a>

## Lizenz

[PolyForm Noncommercial 1.0.0](LICENSE.md): frei für private und andere nicht gewerbliche Nutzung, **keine
kommerzielle Nutzung**. Die Lizenz gilt nur für die Arbeit in diesem Repository. Die Firmware selbst gehört dem
Hersteller und ist nicht enthalten. „Marstek" und „Venus" sind Marken ihres Inhabers und dienen nur zur Beschreibung
der Hardware.

<sub>marstek venus d · vnsd · custom firmware · home assistant · modbus tcp · lokale steuerung · ohne cloud ·
batteriespeicher · solarspeicher · balkonkraftwerk · überschusseinspeisung · entladetiefe</sub>
