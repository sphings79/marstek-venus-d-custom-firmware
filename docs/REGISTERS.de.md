[English](REGISTERS.md) · **Deutsch** · [Zurück zur README](../README.de.md)

# Modbus-Register, Fehlerbehebungen und gespeicherte Einstellungen

## Neue Register: Einstellungen

| Register | Zugriff | Bedeutung | Bereich | Bleibt nach Neustart |
|---|---|---|---|---|
| 48000/48001 | lesen/schreiben | Uhr: Sekunden seit 1970, Ortszeit (beide zusammen schreiben) | | Uhrenbaustein |
| 48002 | lesen/schreiben | Entladetiefe (DoD) in Prozent | 30-95 (0 = Standard 88) | ja |
| 48003 | lesen/schreiben | Überschusseinspeisung: 0 aus, 1 wie Original, 2 erst Haus, dann Akku, Rest ins Netz | 0-2 | ja |
| 48004 | lesen/schreiben | Leistungsklasse des Geräts in Watt | 800 / 2200 / 2500 | ja |
| 48005 | lesen/schreiben | LED an/aus | 0-1 | nein |
| 48006 | lesen/schreiben | Bluetooth-Advertising | 0-1 | ja |
| 48007 | lesen | Zwangslade-Anforderung des BMS | | |
| 48008 | lesen/schreiben | Maximale PV-Leistung aller vier Eingänge in Watt | 100-4000 (Standard 2800) | ja |
| 48009 | lesen/schreiben | LED-Helligkeit, 0 = am hellsten | 0-7 | ja |
| 48010 | lesen/schreiben | Leistungs-Offset beim Eigenverbrauch in Watt, mit Vorzeichen | innerhalb der Lade-/Entladegrenze | ja |
| 48012 | lesen/schreiben | CT-Typ / Stabilisierungsprofil | 0-2 | ja |
| 48013 | lesen/schreiben | Regelverhältnis in Prozent | 30-100 | ja |
| 48015 | lesen/schreiben | Parallelbetrieb-Modus | 0-2 | ja |
| 48016 | lesen/schreiben | Prozentpunkte über der Untergrenze, ab denen wieder entladen wird | 2-20 (Standard 5) | ja |
| 48017 | lesen/schreiben | Kalibrierungsladung: 1 Start, 0 Stopp; Lesen = Status | | nein |
| 48018 | lesen/schreiben | Ladeleistung der Kalibrierungsladung in Watt | 800-2500 (Standard 1000) | ja |
| 48019 | lesen/schreiben | Haltephase am Ende der Kalibrierungsladung: Leistung am Akku in Watt | 0 (aus) oder 50-200 | ja |
| 48020 | lesen/schreiben | Ladegrenze je Pack in Prozent | 50-100 (100 = aus) | ja |
| 48021 | lesen/schreiben | Prozentpunkte unter der Grenze, ab denen ein Pack wieder lädt | 2-20 (Vorgabe 5) | ja |
| 48022 | lesen/schreiben | Netzunabhängige Ladequelle: nichts wird in den Netzstecker eingespeist. Ein- und Ausschalten nur ohne Netz | 0-1 | ja |
| 48023 | lesen/schreiben | Ladeleistung der netzunabhängigen Ladequelle in Watt | 0-2500 | nein |
| 48024 | lesen/schreiben | Packs der nächsten Kalibrierungsladung, Bit 0 = Pack 1 | 0 (alle) - 127 | nein |
| 48025 | lesen/schreiben | Balancing bei leeren, ruhenden Packs (experimentell) | 0-1 (Vorgabe 0) | ja |
| 43100-43129 | lesen/schreiben | Zeitpläne der Original-Firmware | | ja |

## Neue Register: nur lesen

| Register | Bedeutung |
|---|---|
| 20000-20003 | Fehler- und Warn-Bitmasken |
| 20004-20006 | Zählerdaten gültig, frisch, Quelltyp |
| 20007-20009 | Überschusseinspeisung aktiv, angeschlossene PV-Eingänge, MPPT-Betriebsart |
| 20010 | Backup-Funktion (EPS) eingeschaltet |
| 20011 | Entladesperre aktiv: 1 = Entladen ist gesperrt, weil die Untergrenze erreicht wurde, bis zum Freigabepunkt (48016) |
| 20012-20017 | CT-Leistung je Phase |
| 20018-20029 | Netzbezug und Einspeisung als Energie (Tag, Monat, gesamt) |
| 20030-20033 | PV-Energie (Tag, Monat) |
| 20034-20036 | MPPT-Fehler, -Warnung, aktiver Kanal |
| 20037-20042 | Fehlercodes des Wechselrichter-Controllers, Fehlerworte von Pack 1 |
| 20043-20044 | Betriebsart und Leistungskommando als Rohwert (macht die RS485-Steuerung erkennbar) |
| 20045 | Balancing je Pack, Bit 0 = Pack 1 |
| 20046-20059 | Tage und Ladezyklen seit der letzten Vollladung jedes Packs |
| 20900-20915 | Erkennungsblock: Projekt, Build, Modell, Stock-Version, Merkmals-Bits |
| 20100-20671 | Spiegelblock: alle Werte, die die Modbus Suite liest, in drei zusammenhängenden Blöcken (20100-20167, 20200-20418, 20600-20671); 3 Anfragen ersetzen etwa 37 |

## Korrigierte Register der Originalfirmware

| Register | Verhalten im Original | Jetzt |
|---|---|---|
| 44002 / 44003 (max. Lade- / Entladeleistung) | lasen nach einem Neustart 0 | lesen die gespeicherten Werte |
| 32101 und andere Werte mit Vorzeichen und Faktor | falsche Zahlen bei negativen Werten | korrekt |
| 32102 / 32103 | ein einzelnes Lesen von 32103 beendete die Verbindung | 32102 ist ein 16-Bit-Wert mit Vorzeichen, 32103 liefert die Batteriespannung |
| 42000 (RS485-Steuerung) | nach jedem Neustart weg | wird gespeichert und wiederhergestellt |
| 44000 (max. SoC, nur an der RS485 des Wechselrichter-Boards) | in die falsche Speicherzelle geschrieben, nach Neustart weg | wird richtig gespeichert |
| 45603 (Dauer der Batteriekalibrierung) | blieb bei etwa 0 | wird richtig gemessen |

## Behobene Fehler

- Das Lesen von 123-125 Registern in einer Modbus-TCP-Anfrage hängte das Steuerboard auf.
- Modbus-TCP-Fehlerantworten hatten ein falsches Längenfeld.
- Das Entladen konnte gesperrt bleiben, nachdem der Backup-Ausgang bei niedrigem Stand abgeschaltet hatte und
  wiederkam.
- Bei ausgeschaltetem Backup-Ausgang nutzte das Wechselrichter-Board eine höhere Untergrenze als eingestellt.
- Die Steuerung fiel heraus, meist durch den Ruhe-Neustart nach einer Stunde. Solange die RS485-Steuerung aktiv ist,
  findet er nicht mehr statt.
- Bei mehreren Packs stoppte ein leeres Pack das Entladen der anderen.

## Was wird ins EEPROM geschrieben?

**Neue Speicherzellen, die nur die Custom-Firmware nutzt**

| Adresse | Inhalt |
|---|---|
| 0x302-0x33D | Modbus-Zeitpläne (43100) |
| 0x3C0, 0x3D0 | Tag und Zyklenstand der letzten Vollladung je Pack |
| 0x3DC | Balancing bei leeren Packs (48025) |
| 0x3E0 | Netzunabhängige Ladequelle (48022) |
| 0x3E4, 0x3E8 | Ladegrenze und Wiedereinstieg (48021, 48020) |
| 0x3EC | Leistung der Haltephase (48019) |
| 0x3F0 | PV-Obergrenze (48008) |
| 0x3F4 | Freigabe-Abstand der Entladesperre (48016) |
| 0x3F8 | Ladeleistung der Kalibrierung (48018) |
| 0x3FC | RS485-Steuerung ist eingeschaltet (42000) |

Ein Werksreset löscht die Zellen 0x3F0-0x3FC nicht. Die Markierung der Steuerung wird beim Werksreset trotzdem
zurückgesetzt. Kommandierte Richtung und Leistung (42010, 42020, 42021) werden **nicht** gespeichert: Nach einem
Neustart steht der Speicher in der Steuerung auf Standby, bis dein System neu schreibt.

**Originale Einstellungen, die jetzt per Modbus geschrieben werden können**

| Adresse | Einstellung | Register |
|---|---|---|
| 0x090, 0x204 | Leistungsklasse und maximale Entladeleistung (bei 800 W werden auch die Zeitpläne begrenzt) | 48004 |
| 0x201 | Entladetiefe | 48002 |
| 0x36A | Parallelbetrieb | 48015 |
| 0x36B | CT-Typ | 48012 |
| 0x36BD | Bluetooth-Advertising | 48006 |
| 0x370 | Regelverhältnis | 48013 |
| 0x374 | LED-Helligkeit | 48009 |
| 0x375 | Überschusseinspeisung | 48003 |
| 0x383 | Leistungs-Offset | 48010 |

Jedes Schreiben nutzt das EEPROM ein wenig ab. Lass keine Automation diese Einstellungen im Sekundentakt schreiben.
