---
layout: post
title: How to connect a digital piano to a PC
date: 2026-12-26
author: Menelaos Vergis
tags: [digital piano, setup]
image: /images/blog/connect-digital-piano-to-pc/cover.jpg
coverAlt: Connect a digital piano to a PC in two ways, with a USB cable or over Bluetooth MIDI, next to a drawing of a piano linked to a laptop
excerpt: One USB cable is usually all it takes. Here’s which cable to buy, which port to use, when Bluetooth works on Windows, and what to check if nothing happens.
---

**The short answer:** connect the piano's **USB TO HOST** port to the PC with a USB data cable, then switch the piano on. On most recent pianos, Windows sets it up by itself. Bluetooth works too, if your piano has Bluetooth **MIDI** and the app you use can connect to it.

Either way, what travels to the computer is **MIDI**: not sound, but which key you pressed, when, and how hard. That's how an app can tell whether you played the right note.

## USB or Bluetooth?

| | USB | Bluetooth MIDI |
|---|---|---|
| **You need** | A data cable | A piano that has it |
| **Works with** | Most music apps | Fewer apps |
| **Set up** | Plug it in | Connect in the app |
| **Best for** | The first try | A PC across the room |

If you're not sure, start with the cable. It has fewer things that can go wrong.

## Connect by USB

### 1. Find the right port

Look at the back or underneath the piano for a port marked **USB TO HOST**, **USB COMPUTER** or just **USB**. On many pianos it's the square kind, called **USB Type-B**, the same as on a printer. Newer ones may have USB-C.

The flat port marked **USB TO DEVICE** is a different thing: it's for memory sticks, and it won't connect the piano to a computer.

<img src="/images/blog/connect-digital-piano-to-pc/usb-ports.webp" alt="Two ports on a digital piano: the square USB TO HOST port goes to the computer, and the flat USB TO DEVICE port is for memory sticks" width="1200" height="600" loading="lazy">

### 2. Get the right cable

You need a cable with the piano's plug on one end and the PC's on the other. For a square port that's **USB-A to USB-B**, or **USB-C to USB-B** for a laptop with only USB-C.

Two things to check, both from [Yamaha's guide to connecting a computer](https://manual.yamaha.com/mi/common/computer/en/computer_en_rm_y0_04.htm):

- it carries **data**. A charging-only cable fits, and does nothing;
- it's **shorter than 3 metres**.

### 3. Plug it in

1. Switch the piano off.
2. Connect the cable to the piano first, then to the PC.
3. Switch the piano on, and give Windows a few seconds.

Yamaha says its pianos need no extra driver for MIDI on Windows. If yours is another make and Windows doesn't recognise it, look for a USB driver on the maker's support page for your exact model.

## Connect by Bluetooth

Windows and Bluetooth pianos have a catch that most guides leave out.

**Bluetooth audio isn't Bluetooth MIDI.** Many pianos have Bluetooth only so you can play music from your phone through their speakers. That kind doesn't send the keys you press. Look for the words **Bluetooth MIDI** in the manual.

**Pairing in Windows Settings isn't enough by itself.** Windows 11 (25H2 and later) handles USB MIDI out of the box, but as of December 2026 Microsoft still offers [Bluetooth MIDI as a separate preview](https://microsoft.github.io/MIDI/tools/midibluetoothsetup/). So the piano can show as paired while your music app doesn't see it.

What works today is an app that connects to the piano over Bluetooth itself. Land of Keys does:

1. Turn on Bluetooth on the PC. Check that it's on at the piano too.
2. Disconnect the piano from any phone or tablet. It usually talks to one device at a time.
3. In the app, open the piano page from the piano button at the top, and wait a few seconds for the search.
4. Choose your piano and press **Use this one**.

If it isn't in the list, switch the piano off and on, then press **Search again**. Some pianos can only be found for a short while after they start.

## Check that it works

Open your app and press a key. In Land of Keys, the piano page shows every note as you play it. With one piano on a cable there's nothing to choose: it connects by itself. With several, press any key and the one you're playing lights up.

<img src="/images/blog/connect-digital-piano-to-pc/piano-page.webp" alt="The piano page in Land of Keys: the connected digital piano is marked Playing, and the last notes played are listed below it" width="960" height="820" loading="lazy">

## If nothing happens

- **Try another cable.** A charging-only cable looks exactly like a data cable.
- **Check the port.** It has to be TO HOST, not TO DEVICE.
- **Plug straight into the PC**, not through a USB hub.
- **Close other music apps.** Another program may be holding the piano.
- **Restart in order:** close the app, switch the piano off, wait ten seconds, switch it on, open the app.

**Did the sound move to the piano?** Some pianos are also a USB sound device, and Windows may start playing everything through them. Change it back in **Settings > System > Sound**.

## What to do next

Once the keys reach the computer, an app can listen to you play. [Land of Keys](/) shows real sheet music and waits until you press the right key. The first five worlds are free, with no account: [download it for Windows](/download). If you're new to notes, start with [learning to read piano music as an adult](/blog/read-piano-music-as-an-adult).

We test the connection on a Yamaha Clavinova CLP-835, by cable and by Bluetooth. If your piano won't connect, write to [hello@landofkeys.com](mailto:hello@landofkeys.com) with its model and we'll help.

## FAQ

### Do I need a MIDI interface?

Not if your piano has a USB TO HOST port. You need a USB-MIDI interface only for an older piano that has just the round 5-pin MIDI sockets. Connect the piano's MIDI OUT to the interface's IN.

### Can I connect an acoustic piano?

Not with a cable. An acoustic piano has no MIDI, unless a silent or hybrid system has been fitted to it.

### Will I hear the piano through the computer?

Not automatically, because MIDI carries notes and not sound. You keep hearing the piano's own speakers. If your keyboard has none, some apps can make the sound for it, and Land of Keys is one of them.

### Does it work on Windows 10?

By USB, yes. Land of Keys runs on Windows 10 (version 2004 or later) and Windows 11.
