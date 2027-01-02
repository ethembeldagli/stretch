# Sound and touch
- Sounds are off until the person turns them on with a switch called "Sound", and the choice is remembered. Nothing ever depends on hearing them.
- Every sound is short, soft and answers something the person did: nothing on hover, on scroll, while typing, or by itself. Music and loops never.
- Press: a low tap of 30 to 70 ms. Let go: a small rising pop of 90 ms. The big action adds a soft thump. Switch on: two notes up. Off: two notes down. Slider: one click per notch, 24 notches, higher as the value rises. Segmented control: one note per place. Opening rises, closing falls. Message: two bell notes. Success: four notes up. Error: two low notes.
- Notes come from one major pentatonic scale (0, 2, 4, 7, 9 half steps, from C), so any two fit together. Presses within 650 ms of each other climb the scale, then start again.
- On phones that allow it, add a touch of 3 to 16 ms to the same moments. In native apps use the system's own light haptics.
- Sound starts within 20 ms of the press and the picture moves at the same time. On the web, `sound.js` does all of this without audio files.
