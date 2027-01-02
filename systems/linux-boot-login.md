# The Stretch look for Linux boot and login

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

Read [PROMPT.md](../PROMPT.md).

## Rules
- First find the exact version. Show me a plan and ask before you change anything.
- Back up the exact files or settings, and write down how to go back.
- Change one thing at a time and check it.
- Use my own settings and files. Never use root where a user setting works.
- Keep text readable, and keyboard and accessibility working.
- Ask before downloading a theme or module, and never use unknown sources.
- Never disable security.

These are system files and need root, as there is no user setting. A mistake can stop the computer from starting. Make sure I have a live USB first. Never turn off Secure Boot or disk encryption.

## Parts

| Part | Where | Note |
|---|---|---|
| GRUB | Theme folder in `/boot/grub/themes/` (`grub2` on some), `GRUB_THEME` in `/etc/default/grub` | Then rebuild the config with my distribution's command |
| Plymouth | `/usr/share/plymouth/themes/` | Set with `plymouth-set-default-theme -R` where it exists. Check your version |
| SDDM | `/usr/share/sddm/themes/`, choose with `Current=` in a file in `/etc/sddm.conf.d/` | Test with `sddm-greeter-qt6 --test-mode --theme PATH` |
| GDM | Built into GNOME Shell resources | Do not replace them. Change only documented settings |
| Plasma Login Manager | System Settings | Wallpaper only, Breeze look |
| systemd-boot | | Hardly themeable. Leave it |

## Order
1. Find which of these I really use.
2. Copy every file you will edit, and note the current theme names.
3. Login screen first, then Plymouth, then GRUB, with a reboot between.
4. Keep the password prompt, disk unlock prompt and boot menu entries visible.

## Mapping
`bg` behind, `text`, `accent` on the selected entry or progress. Flat, large type. GRUB needs converted fonts (`grub-mkfont`) and has no spring. SDDM can use a QML spring: tune until it overshoots about 12% once. Plymouth: simple fade.

## Undo
Restore the copies, rebuild GRUB config and initramfs. From a live USB if it will not start.
