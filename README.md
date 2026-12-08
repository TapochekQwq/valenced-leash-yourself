# Leash Yourself for Valenced

Leash yourself to another user and get pulled into their voice channel.
Port of the Vencord plugin Leash Yourself by Mr_PanoZzz.

## Profile

Open a user profile and tap the Leash Yourself card to leash or unleash.

## Commands

- `/leash user:<user>` leashes you to a user. Run it again with the same user to unleash.
- `/unleash` removes the leash.
- `/leash-pull` joins your handler's voice channel now.

## Settings

Open the plugin settings in Valenced.

- Pull on leash set: join the handler's channel when you leash.
- Only manual trigger: move only with `/leash-pull`.
- Disconnect when handler leaves.
- Pull back: return to the handler if you are moved away.
- Mute on join: mute your microphone when you join your handler.
- Wait for space: join when the handler's full channel gets a free slot.

## Build

Push to `main`. GitHub Actions builds `tapochekqwq.leash-yourself@<version>.zip` and attaches it to a release.
Local build: `bun install` then `./gradlew packageAllPlugins`. The zip lands in `build/dist`.
