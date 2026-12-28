<img src="docs/images/social-preview.svg" alt="Custom-Firmware für den Marstek Venus D: lokale Steuerung über Home Assistant und Modbus TCP, ohne Cloud" width="100%">

[English](README.md) · **Deutsch**

# Marstek Venus D Custom-Firmware: lokal steuern mit Home Assistant und Modbus TCP, ohne Cloud

**Eine veränderte Firmware für den Batteriespeicher Marstek Venus D (VNSD), ausgelegt auf die Zusammenarbeit mit
Home Assistant und Modbus über den LAN-Anschluss.**

⭐ **Gefällt dir das Projekt? Dann [gib ihm bitte einen Stern](https://github.com/sphings79/marstek-venus-d-custom-firmware)** – so finden es auch andere Venus-D-Besitzer.

> [!IMPORTANT]
> **Firmware erzeugen:** [https://sphings79.github.io/marstek-venus-d-custom-firmware/](https://sphings79.github.io/marstek-venus-d-custom-firmware/)
> Vorher diese Seite ganz lesen. Nutzung auf eigene Gefahr.

> [!WARNING]
> - **Alle Cloud-Funktionen sind entfernt.** Keine Marstek-Cloud, kein MQTT, keine HTTP-Dienste, keine Updates von
>   Marstek. Wer die Cloud weiter nutzen will, darf diese Firmware nicht installieren.
> - **Die Garantie erlischt** mit dem Flashen.
> - **Kein Bezug zu Marstek.** Das ist ein privates Projekt, vom Hersteller weder unterstützt noch freigegeben.
> - **Nutzung auf eigenes Risiko.** Ein falscher oder abgebrochener Flash kann das Gerät unbrauchbar machen.

## Inhalt

[Was ändert sich?](#was-ändert-die-custom-firmware) · [Warnung Überschusseinspeisung](#warnung-überschusseinspeisung-bei-viel-pv-leistung) ·
[Funktionsweise](#wie-funktioniert-es) · [Reihenfolge](#in-welcher-reihenfolge-wird-geflasht) ·
[Zurück zum Original](#wie-komme-ich-zur-original-firmware-zurück) · [Home Assistant](#was-brauche-ich-in-home-assistant) · [FAQ](#faq) · [Änderungsprotokoll](CHANGELOG.de.md)

## Was ändert die Custom-Firmware?

**Control (Steuerplatine)**

- Ohne Cloud: Cloud-, MQTT- und HTTP-Funktionen sind entfernt. Bluetooth bleibt.
- Entladetiefe bis 95 % einstellbar (5 % Rest), dazu einstellbar, ab wann wieder entladen wird.
- Bei mehreren Packs richtet sich der Entladestopp nach dem vollsten Pack statt nach dem Durchschnitt.
- Dritter Modus der Überschusseinspeisung: erst Haus, dann Akku, der Rest ins Netz, bei jedem Ladestand.
- PV-Leistungsgrenze per Modbus einstellbar.
- Kalibrierungsladung, die ein Pack nach dem anderen auf 100 % lädt.
- Der RS485-Steuermodus übersteht einen Neustart.
- Viele zusätzliche Modbus-Register, schnelleres Modbus TCP und ein kompakter Spiegelblock für schnelles Abfragen.
- Ladegrenze je Pack sowie Tage und Zyklen seit der letzten Vollladung jedes Packs.
- Auswahl der Packs für die Kalibrierungsladung, mit optionaler Haltephase zum Balancieren am Ende.
- Netzunabhängige Ladequelle: Solange sie ein ist, wird nichts in den Netzstecker eingespeist.
- Die Modbus-Zeitpläne bleiben nach einem Neustart erhalten.
- Ein Erkennungsblock (20900), der Software sagt, welche Funktionen die Firmware hat.
- Mehrere Fehler der Original-Firmware behoben, darunter Abfragen, die die Modbus-Verbindung hängen ließen oder
  beendeten.

**BMS (in jedem Akkupack)**

- Die Zwangsladung richtet sich nach der niedrigsten Zellspannung (unter 2,70 V, unter 0 °C unter 2,60 V, für 60 s)
  statt nach einem geschätzten Ladestand.
- Kein pauschaler Standby-Abzug vom Ladestand mehr; er wird in jeder Ruhestunde aus der Zellspannung neu berechnet,
  wo die Spannung das zulässt.
- In Ruhe folgt die Anzeige dem berechneten Ladestand, rund 0,5 % pro Minute nach unten und 1 % pro Minute nach oben.
  Im Original sinkt sie dort nur sehr langsam und steigt nie.
- Am Ende der Entladung wird der Ladestand ab 2,90 V Zellspannung allmählich Richtung 5 % geführt, statt lange stehen
  zu bleiben und dann um mehrere Prozent zu springen.
- Schwellen an die 5 % Rest angepasst, Unterstützung für die Kalibrierungsladung.
- Die hohen Zellen werden nach einer Vollladung weiter balanciert.
- Experimentell, Vorgabe aus: Balancing bei leeren, ruhenden Packs (48025). Eine Wirkung ist noch nicht belegt.

**Micro (Wechselrichterplatine)**

- Die Entladegrenze gilt unabhängig davon, ob der Backup-Ausgang ein- oder ausgeschaltet ist.
- Fehlerbehebungen für den Betrieb mit mehreren Packs und für die Kalibrierung.
- Mit der netzunabhängigen Ladequelle werden bis 53 Hz Netzfrequenz akzeptiert (für Generatoren).

Alle neuen und korrigierten Register, die behobenen Fehler und was ins EEPROM geschrieben wird:
**[Modbus-Register, Fehlerbehebungen und gespeicherte Einstellungen](docs/REGISTERS.de.md)**.

## Kein Offline-Endpoint nötig

Neuere Original-Firmware reagiert auf eine fehlende Marstek-Cloud: Version 150 setzt etwa alle 30 Minuten den
Netzwerkchip zurück, Version 151 startet etwa alle 4 Stunden den ganzen Speicher neu. Deshalb betreiben viele einen
lokalen „Offline-Endpoint“, der sich als Cloud ausgibt. **Mit dieser Firmware brauchst du keinen:** Sie baut auf
Version 149 auf, und ihre Cloud-Funktionen sind entfernt, es wartet also nichts auf eine Antwort der Cloud.
Offline-Endpoint und DNS-Umleitung kannst du abschalten.

Der originale Ruhe-Neustart (eine Stunde ohne PV und mit ruhendem Wechselrichter) hat nichts mit der Cloud zu tun. Es
gibt ihn weiterhin, außer solange die RS485-Steuerung aktiv ist.

## Wie schnell sind die Modbus-Abfragen?

Gemessen in Home Assistant am 11.12.2026 an zwei Venus D, einer mit dem alten Zeitverhalten, einer mit dem
schnelleren Modbus TCP und dem Spiegelblock samt Cache-Proxy:

| | 1 Integration, vorher | 1 Integration, nachher | 2 Integrationen, vorher | 2 Integrationen, nachher |
|---|---|---|---|---|
| Stand | Original-Timing | 902 + Proxy-Cache | Original-Timing | 902 + Proxy-Cache |
| Antwort an den Client, Median | 54 ms | **0 ms** | 22 ms | **0 ms** |
| Antwort an den Client, 95 % | 69 ms | **1 ms** | 218 ms | **9 ms** |
| Längste Antwort | 70 ms | **31 ms** | 220 ms | **178 ms** |
| Gelesene Register vom Speicher je Sekunde | 12 | **121** | 15 | **234** |
| Wartezeit auf den Speicher | 9,1 % | **2,4 %** | 29,9 % | **2,9 %** |
| Fehler und Warnungen | 0 | 0 | 0 | 0 |

„Original-Timing“ ist eine frühe Custom-Version, die noch mit dem Zeitverhalten der Original-Firmware antwortet; die
unveränderte Original-Firmware selbst wurde nicht gemessen. „902“ wurde mit einer Vorabversion der 902 gemessen. Die
Zahlen stammen von zwei verschiedenen Geräten und hängen von Netzwerk und Abfrageintervallen ab.

## Warnung: Überschusseinspeisung bei viel PV-Leistung

> [!CAUTION]
> Die Custom-Firmware begrenzt die PV-Leistung deshalb ab Werk auf **2800 W** (Modbus-Register 48008). Wer höher
> stellt (bis 4000 W), tut das auf eigene Gefahr: Mit Überschusseinspeisung und vollen 4000 W PV sind Ströme von rund
> **75 A** möglich. **Das ist ungetestet.** Es ist nicht bekannt, ob die Hardware für 75 A ausgelegt ist. **Es können
> Schäden entstehen, und es besteht potenziell Brandgefahr.**

## Wie funktioniert es?

Die [Patch-Seite](https://sphings79.github.io/marstek-venus-d-custom-firmware/) läuft vollständig in deinem Browser. Du wählst die
**Original-Firmware-Dateien** deines Geräts aus, die Seite erkennt sie an ihrer SHA-256-Prüfsumme, ändert die nötigen
Bytes und prüft das Ergebnis erneut. Gleiche Eingabe ergibt immer die gleiche Ausgabe. Deine Dateien werden nirgendwohin
übertragen. **In diesem Repository liegt keine Firmware**, nur die geänderten Bytes.

| Komponente | Benötigte Originalversion | Wird zu |
|---|---|---|
| BMS | 118 | 703 |
| Control | 149 | 903 |
| Micro | 116 | 803 |

Die Originaldateien gibt es im
[Marstek-Firmware-Archiv](https://github.com/sphings79/marstek-firmware-archiv) (Modell `VNSD-0`).

Das Projekt ist **nur für den Venus D (VNSD)**. Die Dateien nicht auf einen Venus A, C oder E flashen.

## In welcher Reihenfolge wird geflasht?

**Alle drei Teile müssen installiert werden**, genau in dieser Reihenfolge:

**1. BMS → 2. Control → 3. Micro**

Bei mehreren Akkupacks braucht jedes Pack dieselbe BMS-Version. Solange die Versionen abweichen, können Laden und
Entladen blockiert sein.

Geflasht wird per Bluetooth mit [Marstek BLE Control](https://sphings-dev.de/marstek/control/) in Chrome, Edge oder
Bluefy ([Quellcode](https://github.com/sphings79/marstek-ble-control)).

## Wie komme ich zur Original-Firmware zurück?

Die Originaldateien aus dem [Firmware-Archiv](https://github.com/sphings79/marstek-firmware-archiv) auf demselben Weg
und in derselben Reihenfolge flashen: **BMS → Control → Micro**. Die Garantie kommt damit nicht zurück.

## Was brauche ich in Home Assistant?

- **[Marstek Modbus Suite](https://github.com/sphings79/marstek-modbus-suite) 4.3.0 oder neuer**, um alle Funktionen
  zu nutzen.
- Den Speicher per **LAN-Kabel** angeschlossen.
- **Mehr als eine Verbindung zum Speicher**, zum Beispiel zwei Home-Assistant-Integrationen? Dafür gibt es den
  [Marstek Custom FW Modbus Proxy](https://github.com/sphings79/marstek-custom-fw-modbus-proxy). Er teilt einen
  Speicher unter mehreren Clients auf und beantwortet die meisten Abfragen aus seinem Cache.

## FAQ

**Funktioniert die Marstek-App noch?** Alles, was die Cloud braucht, nicht. Bluetooth bleibt.

**Bekomme ich noch Firmware-Updates von Marstek?** Nein. Ein Original-Update entfernt die Änderungen.

**Ist die Firmware stabil?** Die Versionen 903, 803 und 703 sind neu. Teile davon sind am Gerät noch nicht belegt, zum
Beispiel die höhere Netzfrequenz am Generator und das Balancing leerer Packs. Es gibt keine Garantie.

**Darf ich sie gewerblich einsetzen?** Nein. Siehe Lizenz.

## Unterstützen

Wenn dir das Projekt hilft, freue ich mich über einen Stern auf GitHub, oder du
[spendierst mir einen Kaffee](https://buymeacoffee.com/sphings).

<a href="https://buymeacoffee.com/sphings"><img src="https://img.shields.io/badge/Buy%20me%20a%20coffee-sphings-FFC107?style=for-the-badge&logo=buymeacoffee&logoColor=black" alt="Buy me a coffee"></a>

## Lizenz

[PolyForm Noncommercial 1.0.0](LICENSE.md): frei für private und andere nicht gewerbliche Nutzung, **keine
kommerzielle Nutzung**. Die Lizenz gilt nur für die Arbeit in diesem Repository. Die Firmware selbst gehört dem
Hersteller und ist nicht enthalten. „Marstek" und „Venus" sind Marken ihres Inhabers und dienen nur zur Beschreibung
der Hardware.

<sub>marstek venus d · vnsd · custom firmware · home assistant · modbus tcp · lokale steuerung · ohne cloud ·
batteriespeicher · solarspeicher · balkonkraftwerk · überschusseinspeisung · entladetiefe</sub>
