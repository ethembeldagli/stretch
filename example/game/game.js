// What the menu does, with no design in it. Both versions load this same file. A made-up game. MIT.
import { keep } from '../keep.js';
const START = { quality: 'High', difficulty: 'Normal', music: 70, effects: 85, fullscreen: true, subtitles: false, shake: true };
const kept = keep('example-game', START);
export const SAVE = { place: 'Harbour', hours: 12 }; // the last saved game
export const QUALITY = ['Low', 'Medium', 'High', 'Very high', 'Ultra'];
export const DIFFICULTY = ['Easy', 'Normal', 'Hard'];
export const KEYS = [['Move', 'W A S D'], ['Jump', 'Space'], ['Use', 'E'], ['Map', 'M'], ['Pause', 'Esc']];
export const get = (name) => kept.get()[name];
export const set = (name, value) => kept.set({ [name]: value });
export const reset = () => kept.set(START);
export const changed = kept.changed; // changed(draw) calls draw now and after every change
