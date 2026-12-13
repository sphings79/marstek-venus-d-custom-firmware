**English** · [Deutsch](REGISTERS.de.md) · [Back to the README](../README.md)

# Modbus registers, fixes and stored settings

## New registers: settings

| Register | Access | Meaning | Range | Kept after restart |
|---|---|---|---|---|
| 48000/48001 | read/write | Clock: seconds since 1970, local time (write both at once) | | clock chip |
| 48002 | read/write | Depth of discharge in percent | 30-95 (0 = default 88) | yes |
| 48003 | read/write | Surplus feed-in: 0 off, 1 as original, 2 house first, then battery, rest to grid | 0-2 | yes |
| 48004 | read/write | Device power class in watts | 800 / 2200 / 2500 | yes |
| 48005 | read/write | LED on/off | 0-1 | no |
| 48006 | read/write | Bluetooth advertising | 0-1 | yes |
| 48007 | read | Forced-charge request of the BMS | | |
| 48008 | read/write | Maximum PV power of all four inputs in watts | 100-4000 (default 4000) | yes |
| 48009 | read/write | LED brightness, 0 = brightest | 0-7 | yes |
| 48010 | read/write | Power offset for self-consumption in watts, signed | within charge/discharge limit | yes |
| 48012 | read/write | CT type / stabilisation profile | 0-2 | yes |
| 48013 | read/write | Control ratio in percent | 30-100 | yes |
| 48015 | read/write | Parallel operation mode | 0-2 | yes |
| 48016 | read/write | Percentage points above the floor at which discharging is allowed again | 2-20 (default 5) | yes |
| 48017 | read/write | Calibration charge: write 1 start, 0 stop; read = status | | no |
| 48018 | read/write | Charge power of the calibration charge in watts | 800-2500 (default 1000) | yes |

## New registers: read-only values

| Register | Meaning |
|---|---|
| 20000-20003 | Error and warning bit masks |
| 20004-20006 | Meter data valid, fresh, source type |
| 20007-20009 | Surplus feed-in active, connected PV inputs, MPPT operating mode |
| 20010 | Backup (EPS) function enabled |
| 20011 | Discharge lock active: 1 = discharging is blocked because the floor was reached, until the release point (48016) |
| 20012-20017 | CT power per phase |
| 20018-20029 | Grid import and export energy (day, month, total) |
| 20030-20033 | PV energy (day, month) |
| 20034-20036 | MPPT error, warning, active channel |
| 20037-20042 | Inverter controller error codes, error words of pack 1 |
| 20043-20044 | Raw work mode and raw power command (tells the RS485 control mode apart) |
| 20100-20671 | Mirror block: all values the Modbus Suite reads, in three contiguous blocks (20100-20167, 20200-20418, 20600-20671), so 3 requests replace about 37 |

## Fixed registers of the original firmware

| Register | Original behaviour | Now |
|---|---|---|
| 44002 / 44003 (max. charge / discharge power) | read 0 after a restart | read the stored values |
| 32101 and other signed values with a scaling factor | wrong numbers when negative | correct |
| 32102 / 32103 | a single read of 32103 killed the connection | 32102 is a signed 16-bit value, 32103 returns the battery voltage |
| 42000 (RS485 control mode) | lost after every restart | stored and restored |
| 44000 (max. state of charge, only on the RS485 port of the inverter board) | written into the wrong memory cell, lost after a restart | stored correctly |
| 45603 (duration of the battery calibration) | stayed at about 0 | measured correctly |

## Fixed bugs

- Reading 123-125 registers in one Modbus TCP request hung the control board.
- Modbus TCP error replies had a wrong length field.
- Discharging could stay blocked after the backup output had switched off at low charge and come back.
- With the backup output off, the inverter board used a higher discharge floor than the one that was set.
- The control mode dropped out, usually because of the idle restart after one hour. This restart no longer happens
  while the RS485 control mode is active.
- With several packs, one empty pack stopped the discharge of the others.

## What is stored in the EEPROM?

**New memory cells used only by the custom firmware**

| Address | Content |
|---|---|
| 0x3F0 | PV power limit (48008) |
| 0x3F4 | Release offset of the discharge lock (48016) |
| 0x3F8 | Calibration charge power (48018) |
| 0x3FC | RS485 control mode is on (42000) |

A factory reset does not erase these four cells. The control mode mark is cleared on a factory reset anyway. The
commanded power and direction (42010, 42020, 42021) are **not** stored: after a restart the battery is in control mode
with standby until your system writes again.

**Original settings that can now be written over Modbus**

| Address | Setting | Register |
|---|---|---|
| 0x090, 0x204 | Power class and maximum discharge power (at 800 W the schedule slots are limited too) | 48004 |
| 0x201 | Depth of discharge | 48002 |
| 0x36A | Parallel operation mode | 48015 |
| 0x36B | CT type | 48012 |
| 0x36BD | Bluetooth advertising | 48006 |
| 0x370 | Control ratio | 48013 |
| 0x374 | LED brightness | 48009 |
| 0x375 | Surplus feed-in | 48003 |
| 0x383 | Power offset | 48010 |

Each write wears the EEPROM a little. Do not let an automation write these settings every few seconds.
