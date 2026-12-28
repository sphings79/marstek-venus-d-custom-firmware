<p><img src="docs/images/readme/en/hero.svg" alt="Your battery. Your network. Custom firmware for the Marstek Venus D" width="100%"></p>

**English** · [Deutsch](README.de.md)

# Marstek Venus D custom firmware: local control with Home Assistant and Modbus TCP, no cloud

<p align="center">Like the project? A star helps other Venus D owners to find it.</p>
<p align="center">
  <a href="https://sphings79.github.io/marstek-venus-d-custom-firmware/"><img src="docs/images/readme/en/btn_build.svg" width="260" alt="Build firmware"></a>
  <a href="https://github.com/sphings79/marstek-venus-d-custom-firmware"><img src="docs/images/readme/en/btn_star.svg" width="260" alt="Star on GitHub"></a>
  <br>
  <a href="https://buymeacoffee.com/sphings"><img src="docs/images/readme/en/btn_coffee.svg" width="260" alt="Buy me a coffee"></a>
</p>

<p align="center"><a href="https://github.com/sphings79/marstek-modbus-suite">Modbus Suite for Home Assistant</a> · <a href="CHANGELOG.md">Changelog</a> · <a href="docs/DETAILS.md">All details</a></p>

> [!WARNING]
> **Use at your own risk.** Flashing voids your warranty, and **all cloud functions are gone** (no Marstek cloud, no
> MQTT, no updates from Marstek). Not a Marstek project. A wrong or interrupted flash can leave the device unusable.

## Why switch?

<p align="center">
  <img src="docs/images/readme/en/tile_local.svg" alt="No cloud" width="32%">
  <img src="docs/images/readme/en/tile_depth.svg" alt="Up to 95 % usable" width="32%">
  <img src="docs/images/readme/en/tile_packs.svg" alt="Every pack in view" width="32%">
  <img src="docs/images/readme/en/tile_bms.svg" alt="Honest charge level" width="32%">
  <img src="docs/images/readme/en/tile_calib.svg" alt="Calibrate by choice" width="32%">
  <img src="docs/images/readme/en/tile_source.svg" alt="Off-grid charging" width="32%">
  <img src="docs/images/readme/en/tile_surplus.svg" alt="Smart surplus" width="32%">
  <img src="docs/images/readme/en/tile_plans.svg" alt="Schedules stay" width="32%">
  <img src="docs/images/readme/en/tile_modbus.svg" alt="More Modbus" width="32%">
  <img src="docs/images/readme/en/tile_balance.svg" alt="Cell balancing" width="32%">
  <img src="docs/images/readme/en/tile_diag.svg" alt="Full diagnostics" width="32%">
  <img src="docs/images/readme/en/tile_fixes.svg" alt="Bugs fixed" width="32%">
</p>

## Cell balancing

<p><img src="docs/images/readme/en/balancing.svg" alt="Cell balancing after a full charge, schematic" width="100%"></p>

<p><img src="docs/images/readme/en/balancing_parallel.svg" alt="Pack 1 keeps balancing while pack 2 is charging" width="100%"></p>

- **Also while other packs are charging:** a full pack keeps balancing although the next one is already being charged. Each pack does this on its own. It pauses when the pack itself discharges or a cell is below 3.2 V. Above 45 °C, on a fault or a restart it stops.
- **On after a full charge:** cells that were balanced while charging are balanced further, 1 minute per mV above the lowest cell, 6 hours at most.
- **Visible:** register 20045 and the Modbus Suite show which pack is balancing.
- **Hold phase:** if wanted, keep charging with 50–200 W at the end of the calibration charge (48019).
- **Experimental, off by default:** balancing of empty, resting packs (48025). Its effect has not been shown yet.

## More Modbus: what you can do with it

<p align="center">
  <img src="docs/images/readme/en/example_winter.svg" alt="Keep a reserve in winter" width="49%">
  <img src="docs/images/readme/en/example_gentle.svg" alt="Go easy on cells" width="49%">
  <img src="docs/images/readme/en/example_generator.svg" alt="Charge from a generator" width="49%">
  <img src="docs/images/readme/en/example_pv.svg" alt="Limit PV power" width="49%">
  <img src="docs/images/readme/en/example_night.svg" alt="LED off at night" width="49%">
  <img src="docs/images/readme/en/example_calib.svg" alt="Calibrate one pack" width="49%">
</p>

All values can be switched and automated in Home Assistant. [See all registers](docs/REGISTERS.md)

<p align="center">Convinced? Your firmware is three steps away. And I am happy about a star.</p>
<p align="center">
  <a href="https://sphings79.github.io/marstek-venus-d-custom-firmware/"><img src="docs/images/readme/en/btn_build.svg" width="260" alt="Build firmware"></a>
  <a href="https://github.com/sphings79/marstek-venus-d-custom-firmware"><img src="docs/images/readme/en/btn_star.svg" width="260" alt="Star on GitHub"></a>
  <br>
  <a href="https://buymeacoffee.com/sphings"><img src="docs/images/readme/en/btn_coffee.svg" width="260" alt="Buy me a coffee"></a>
</p>

## Also included

- Read and set the clock, LED brightness, Bluetooth visibility
- CT profile, self-consumption offset, regulation ratio, parallel operation, power class
- The resting packs take turns
- The EEPROM is only written when a value changes
- An identification block that lets the Suite recognise the functions itself

## Fixed bugs and weaknesses of the original firmware

### Discharging

- **Fullest pack instead of the average:** with several packs, the discharge stop, backup reserve and the limits of the schedules follow the fullest pack. Before, an almost empty pack stopped the others as well.
- The configured floor also applies with the backup output off. Before, the inverter then used its own, higher one.
- Discharging could stay blocked after the backup output had switched off at a low level and came back.

### Charge level, packs and balancing

- Balancing starts from 0.25 A of charge current instead of above 1 A.
- At a low level and idle, the first pack always carried the standby load. Now the fullest one does.
- The displayed charge level hardly fell at rest, never rose and jumped several percent at low cell voltage.
- The forced charge followed an estimated charge level instead of the cell voltage.

### Modbus and control

- Long Modbus reads (123–125 registers) hung the control board.
- Negative values were shown wrongly, reading register 32103 dropped the connection.
- Modbus TCP error answers had a wrong length field.
- Maximum charge and discharge power read 0 after a restart, the maximum SoC (44000) was lost.
- The battery calibration duration stayed at about 0.
- RS485 control dropped out, mostly because of the idle restart after one hour.
- Schedules written over Modbus were gone after a restart.

## Original versus custom

| | Original | Custom firmware |
|---|---|---|
| Marstek cloud | yes | **removed, Bluetooth stays** |
| Offline endpoint needed | often, with newer versions | **no** |
| Discharge stop with several packs | by the average | **by the fullest pack** |
| Forced charge | by estimated charge level | **by the lowest cell voltage** |
| Charge level at rest | creeps down, never rises | **follows the calculated value** |
| Modbus schedules after a restart | gone | **kept** |
| Updates from Marstek | yes | **no** |
| Manufacturer warranty | yes | **void** |

## What it looks like in Home Assistant

<p><img src="docs/images/readme/en/shot_overview.png" alt="Overview in the Marstek Modbus Suite (example with four packs)" width="100%"></p>
<p align="center"><sub>Overview in the Marstek Modbus Suite (example with four packs)</sub></p>
<p><img src="docs/images/readme/en/shot_cells.png" alt="Cell voltages per pack (example with four packs)" width="100%"></p>
<p align="center"><sub>Cell voltages per pack (example with four packs)</sub></p>
<p><img src="docs/images/readme/en/shot_control.png" alt="Control from Home Assistant, the fields of the custom firmware are marked" width="100%"></p>
<p align="center"><sub>Control from Home Assistant, the fields of the custom firmware are marked</sub></p>

## Three steps

<p><img src="docs/images/readme/en/steps.svg" alt="Load the original files, build on the patch page, flash BMS, Control and Micro" width="100%"></p>

The same input always gives the same output, your files never leave the browser. The original files are in the
[firmware archive](https://github.com/sphings79/marstek-firmware-archiv), flashing is done with [Marstek BLE Control](https://sphings-dev.de/marstek/control/), always all three parts in the order
**BMS → Control → Micro**. All battery packs need the same BMS version. Going back to the original works the same way,
it does not bring the warranty back.

| Component | Original version needed | Becomes |
|---|---|---|
| BMS | 118 | 703 |
| Control | 149 | 903 |
| Micro | 116 | 803 |

## What you need

- A Marstek Venus D (VNSD). Do **not** flash a Venus A, C or E.
- [Marstek Modbus Suite](https://github.com/sphings79/marstek-modbus-suite) 4.3.0 or newer
- The battery on a LAN cable
- **Several clients?** The [Modbus proxy](https://github.com/sphings79/marstek-custom-fw-modbus-proxy) holds the only connection to the battery. It remembers the answers and serves most reads of all clients from its cache, so the battery is not flooded with requests.

## Please read first

> [!CAUTION]
> **Fire hazard with a lot of PV power.** 2800 W are set by default (Modbus register 48008). Raising it (up to 4000 W)
> is at your own risk: with surplus feed-in and the full 4000 W of PV, currents of about **75 A** are possible.
> **This is untested.** It is not known whether the hardware is designed for it. Damage can occur, and there is a
> potential fire hazard.

- Not a Marstek project, neither supported nor endorsed.
- A wrong or interrupted flash can leave the device unusable.
- Not yet proven on a real device are, for example, the higher grid frequency with a generator and the balancing of empty packs.

## More details

[All changes in detail, measurements and FAQ](docs/DETAILS.md) · [Registers, fixes and stored settings](docs/REGISTERS.md) · [Changelog](CHANGELOG.md)

<p align="center">Please leave a star if the project helps you.</p>
<p align="center">
  <a href="https://sphings79.github.io/marstek-venus-d-custom-firmware/"><img src="docs/images/readme/en/btn_build.svg" width="260" alt="Build firmware"></a>
  <a href="https://github.com/sphings79/marstek-venus-d-custom-firmware"><img src="docs/images/readme/en/btn_star.svg" width="260" alt="Star on GitHub"></a>
  <br>
  <a href="https://buymeacoffee.com/sphings"><img src="docs/images/readme/en/btn_coffee.svg" width="260" alt="Buy me a coffee"></a>
</p>

## Support

If the project helps you, a [star on GitHub](https://github.com/sphings79/marstek-venus-d-custom-firmware) is appreciated, and you can
[buy me a coffee](https://buymeacoffee.com/sphings).

<a href="https://buymeacoffee.com/sphings"><img src="https://img.shields.io/badge/Buy%20me%20a%20coffee-sphings-FFC107?style=for-the-badge&logo=buymeacoffee&logoColor=black" alt="Buy me a coffee"></a>

## License

[PolyForm Noncommercial 1.0.0](LICENSE.md): free for private and other non-commercial use, **no commercial use**.
The license covers the work in this repository only. The firmware itself belongs to its manufacturer and is not part
of it. "Marstek" and "Venus" are trademarks of their respective owner and are used only to describe the hardware.

<sub>marstek venus d · vnsd · custom firmware · home assistant · modbus tcp · local control · without cloud ·
battery storage · solar storage · balcony power plant · surplus feed-in · depth of discharge</sub>
