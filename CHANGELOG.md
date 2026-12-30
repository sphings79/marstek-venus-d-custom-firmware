# Changelog

**English** · [Deutsch](CHANGELOG.de.md)

The three parts belong together. Flash BMS, then Control, then Micro. Newest version first.

## 2026-12-28: BMS 703, Control 903, Micro 803

### Control 903

- **Changed on 30 December 2026:** the grid-independent charge source (48022) can only be switched on without grid at
  the plug (exception 6 otherwise), as was already the case for switching it off. 903 was rebuilt for this: if you
  built it earlier, build and flash the Control again.
- The PV power is limited to 2800 W by default (48008, adjustable up to 4000 W). A value you have written yourself is
  kept. 903 was rebuilt for this: if you flashed the first 903, your default is still 4000 W; flash the Control again
  or write 48008 = 2800.
- Charge limit per pack, and the days and cycles since each pack was last full.
- Choice of the packs for a calibration charge, an optional balancing hold at the end, and a write lock while the
  calibration is running.
- A grid-independent charge source with its own charge power. While on, nothing is fed into the grid plug.
- A balancing mask that shows which packs are balancing (20045).
- The Modbus schedules survive a restart.
- The EEPROM is only written when a value changes.
- An identification block (20900-20915) that tells software project, build and features, including "cloud-free".
- Unused registers answer with exception 2 instead of 0.
- 48007 is read-only, and 48010 rejects values outside the charge and discharge limit instead of clipping them.

### BMS 703

- The idle pack rotates.
- The BMS reports when it is balancing.
- The high cells are balanced on after a full charge.
- A charge limit per pack.
- Experimental, off by default: balancing of empty, resting packs (48025). Its effect has not been shown yet.

### Micro 803

- The EEPROM is only written when a value changes.
- With the grid-independent charge source on, the accepted grid frequency reaches 53 Hz (for generators). Not tried
  with a real generator yet.

## 2026-12-16: BMS 702, Control 902, Micro 802

First public version.
