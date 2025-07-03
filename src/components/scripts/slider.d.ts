// slider.d.ts

declare module '../scripts/slider' {
  export default function initSlider(): void;
}
declare module '../scripts/slider.js' {
  import initSlider from '../scripts/slider';
  export default initSlider;
}