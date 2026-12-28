<img src="docs/images/social-preview.svg" alt="Custom firmware for the Marstek Venus D: local control via Home Assistant and Modbus TCP, without the cloud" width="100%">

**English** · [Deutsch](README.de.md)

# Marstek Venus D custom firmware: local control with Home Assistant and Modbus TCP, no cloud

**A modified firmware for the Marstek Venus D battery storage (VNSD) that is built to work with Home Assistant over
Modbus on the LAN port.**

⭐ **Like the project? Please [give it a star](https://github.com/sphings79/marstek-venus-d-custom-firmware)** – it helps other Venus D owners to find it.

> [!IMPORTANT]
> **Build your firmware:** [https://sphings79.github.io/marstek-venus-d-custom-firmware/](https://sphings79.github.io/marstek-venus-d-custom-firmware/)
> Read this whole page first. Use it at your own risk.

> [!WARNING]
> - **All cloud functions are removed.** No Marstek cloud, no MQTT, no HTTP services, no updates from Marstek. If you
>   want to keep using the cloud features, do not install this firmware.
> - **Your warranty is void** once you flash it.
> - **Not affiliated with Marstek.** This is a private project, not endorsed or supported by the manufacturer.
> - **Use at your own risk.** A wrong or interrupted flash can leave the device unusable.

## Contents

[What changes?](#what-does-the-custom-firmware-change) · [Surplus feed-in warning](#warning-surplus-feed-in-with-a-lot-of-pv-power) ·
[How it works](#how-does-it-work) · [Installation order](#which-order-do-i-have-to-flash-in) ·
[Back to original](#how-do-i-get-back-to-the-original-firmware) · [Home Assistant](#what-do-i-need-in-home-assistant) · [FAQ](#faq) · [Changelog](CHANGELOG.md)

## What does the custom firmware change?

**Control (the energy management board)**

- No cloud: cloud, MQTT and HTTP functions are removed. Bluetooth stays.
- Depth of discharge adjustable up to 95 % (5 % floor), with an adjustable point at which discharging is allowed again.
- With several battery packs, the discharge stop follows the fullest pack instead of the average.
- A third surplus feed-in mode: house first, then battery, the rest goes to the grid at any state of charge.
- A PV power limit that can be set over Modbus.
- A calibration charge that fills one pack after the other to 100 %.
- The RS485 control mode survives a restart.
- Many additional Modbus registers, faster Modbus TCP and a compact mirror block for fast polling.
- A charge limit per pack, and the days and cycles since each pack was last full.
- Choice of the packs for a calibration charge, with an optional balancing hold at the end.
- A grid-independent charge source: while on, nothing is fed into the grid plug.
- The Modbus schedules survive a restart.
- An identification block (20900) that tells software which features the firmware has.
- Fixes for several faults of the original firmware, among them requests that hung or dropped the Modbus connection.

**BMS (in every battery pack)**

- The forced charge is triggered by the lowest cell voltage (below 2.70 V, below 2.60 V under 0 °C, for 60 s) instead
  of an estimated state of charge.
- No fixed standby deduction from the state of charge; it is recalculated from the cell voltage during every idle hour
  where the voltage allows it.
- At rest the displayed state of charge follows the calculated one, about 0.5 % per minute downwards and 1 % per
  minute upwards. The original only creeps down there and never goes up.
- At the end of a discharge the state of charge is led gradually towards 5 % from a cell voltage of 2.90 V on, instead
  of staying high and then jumping several percent.
- Thresholds matched to the 5 % floor, and support for the calibration charge.
- The high cells are balanced on after a full charge.
- Experimental, off by default: balancing of empty, resting packs (48025). Its effect has not been shown yet.

**Micro (the inverter board)**

- The discharge floor applies no matter whether the backup output is on or off.
- Fixes for multi-pack operation and for the calibration.
- With the grid-independent charge source on, the accepted grid frequency reaches 53 Hz (for generators).

All new and fixed registers, the fixed bugs and what is stored in the EEPROM:
**[Modbus registers, fixes and stored settings](docs/REGISTERS.md)**.

## No offline endpoint needed

Newer original firmware acts on a missing Marstek cloud: version 150 resets the network chip about every 30 minutes,
version 151 restarts the whole battery about every 4 hours. That is why people run a local "offline endpoint" that
pretends to be the cloud. **With this firmware you do not need one:** it is built on version 149, and its cloud
functions are removed, so nothing waits for a cloud answer. You can switch your offline endpoint and its DNS redirect
off.

The original idle restart (one hour without PV and with an idle inverter) has nothing to do with the cloud. It still
exists, except while the RS485 control mode is active.

## How fast are the Modbus reads?

Measured in Home Assistant on 11 December 2026 on two Venus D, one with the old timing and one with the faster Modbus
TCP and the mirror block plus the caching proxy:

| | 1 integration, before | 1 integration, after | 2 integrations, before | 2 integrations, after |
|---|---|---|---|---|
| Build | original timing | 902 + proxy cache | original timing | 902 + proxy cache |
| Answer to the client, median | 54 ms | **0 ms** | 22 ms | **0 ms** |
| Answer to the client, 95 % | 69 ms | **1 ms** | 218 ms | **9 ms** |
| Longest answer | 70 ms | **31 ms** | 220 ms | **178 ms** |
| Registers read from the battery per second | 12 | **121** | 15 | **234** |
| Time spent waiting for the battery | 9.1 % | **2.4 %** | 29.9 % | **2.9 %** |
| Errors and warnings | 0 | 0 | 0 | 0 |

"Original timing" is an early custom build that still answers with the timing of the original firmware; the unchanged
original firmware itself was not measured. "902" was measured with a pre-release of 902. The numbers come from two
different devices and depend on the network and the polling intervals.

## Warning: surplus feed-in with a lot of PV power

> [!CAUTION]
> The custom firmware therefore limits the PV power to **2800 W** by default (Modbus register 48008). Raising it
> (up to 4000 W) is at your own risk: with surplus feed-in and the full 4000 W of PV, currents of about **75 A** are
> possible. **This is untested.** It is not known whether the hardware is designed for 75 A. **Damage can occur, and
> there is a potential fire hazard.**

## How does it work?

The [patch page](https://sphings79.github.io/marstek-venus-d-custom-firmware/) runs completely in your browser. You choose the
**original firmware files** of your device, the page recognises them by their SHA-256 checksum, changes the necessary
bytes and checks the result again. The same input always gives the same output. Your files are not sent anywhere.
**No firmware is included in this repository**, only the changed bytes.

| Component | Original version needed | Becomes |
|---|---|---|
| BMS | 118 | 703 |
| Control | 149 | 903 |
| Micro | 116 | 803 |

The original files are available in the
[Marstek firmware archive](https://github.com/sphings79/marstek-firmware-archiv) (model `VNSD-0`).

This project is **for the Venus D (VNSD) only**. Do not flash these files to a Venus A, C or E.

## Which order do I have to flash in?

**All three parts must be installed**, in exactly this order:

**1. BMS → 2. Control → 3. Micro**

With several battery packs, every pack needs the same BMS version. Charging and discharging may be blocked while the
versions differ.

Flashing is done over Bluetooth with [Marstek BLE Control](https://sphings-dev.de/marstek/control/) in Chrome, Edge or
Bluefy ([source](https://github.com/sphings79/marstek-ble-control)).

## How do I get back to the original firmware?

Flash the original files from the [firmware archive](https://github.com/sphings79/marstek-firmware-archiv) the same
way and in the same order: **BMS → Control → Micro**. Getting the original firmware back does not give you the
warranty back.

## What do I need in Home Assistant?

- **[Marstek Modbus Suite](https://github.com/sphings79/marstek-modbus-suite) 4.3.0 or newer** to use all functions.
- The battery connected by **LAN cable**.
- **More than one connection to the battery**, for example two Home Assistant integrations? Use the
  [Marstek Custom FW Modbus Proxy](https://github.com/sphings79/marstek-custom-fw-modbus-proxy). It lets several
  clients share one battery and answers most reads from its cache.

## FAQ

**Does the Marstek app still work?** Everything that needs the cloud does not. Bluetooth remains.

**Do I still get firmware updates from Marstek?** No. Installing an original update removes the changes.

**Is the firmware stable?** The versions 903, 803 and 703 are new. Parts of them have not been proven on a real device yet, for
example the higher grid frequency with a generator and the balancing of empty packs. There is no guarantee.

**May I use it commercially?** No. See the license.

## Support

If the project helps you, a star on GitHub is appreciated, and you can
[buy me a coffee](https://buymeacoffee.com/sphings).

<a href="https://buymeacoffee.com/sphings"><img src="https://img.shields.io/badge/Buy%20me%20a%20coffee-sphings-FFC107?style=for-the-badge&logo=buymeacoffee&logoColor=black" alt="Buy me a coffee"></a>

## License

[PolyForm Noncommercial 1.0.0](LICENSE.md): free for private and other non-commercial use, **no commercial use**.
The license covers the work in this repository only. The firmware itself belongs to its manufacturer and is not part
of it. "Marstek" and "Venus" are trademarks of their respective owner and are used only to describe the hardware.

<sub>marstek venus d · vnsd · custom firmware · home assistant · modbus tcp · local control · without cloud ·
battery storage · solar storage · balcony power plant · surplus feed-in · depth of discharge</sub>
