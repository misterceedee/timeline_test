// skyGradients.js
const gradientAstronomicalDawnSky =
  'linear-gradient(180deg, #0b1026 0%, #1b2350 33%, #3a3f7a 66%, #6e5a93 100%)';
const gradientBlueHourSky =
  'linear-gradient(180deg, #1e2a5a 0%, #3e5a9a 33%, #8fa6cf 66%, #d7c3d3 100%)';
const gradientFirstLightSky =
  'linear-gradient(180deg, #4b5e9c 0%, #a58cb8 33%, #f2a7a0 66%, #ffd3a5 100%)';
const gradientHighNoonSky =
  'linear-gradient(180deg, #2d7fd3 0%, #5fa4e8 33%, #a9cff3 66%, #e9f4fd 100%)';
const gradientAfternoonGoldSky =
  'linear-gradient(180deg, #6fa3d8 0%, #b9c9d9 33%, #ebd7b1 66%, #f6c58a 100%)';
const gradientGoldenHourSky =
  'linear-gradient(180deg, #f2c14e 0%, #f29a4a 33%, #e8644c 66%, #a63d55 100%)';
const gradientSunsetFireSky =
  'linear-gradient(180deg, #2b1b4a 0%, #8a2f5e 33%, #e8554a 66%, #ffb45e 100%)';
const gradientDuskVioletSky =
  'linear-gradient(180deg, #141b3d 0%, #3d2c6b 33%, #8c4f8e 66%, #e58a86 100%)';
const gradientMidnightSky =
  'linear-gradient(180deg, #04060f 0%, #0a1024 33%, #14213f 66%, #22355e 100%)';

const INK_LIGHT_ALPHA = '#f8fafc7c';
const INK_LIGHT = '#f8fafc';
const INK_DARK_ALPHA = '#11182725';
const INK_DARK = '#111827';

export const SKY_FADE_S = 3;

export function getSky(date = new Date()) {
  const hour = date.getHours() + date.getMinutes() / 60;

  switch (true) {
    case hour < 4.5:
      return {
        background: gradientMidnightSky,
        ink: INK_LIGHT_ALPHA,
        textInk: INK_LIGHT,
      };
    case hour < 5.75:
      return {
        background: gradientAstronomicalDawnSky,
        ink: INK_LIGHT_ALPHA,
        textInk: INK_LIGHT,
      };
    case hour < 6.5:
      return {
        background: gradientBlueHourSky,
        ink: INK_LIGHT_ALPHA,
        textInk: INK_LIGHT,
      };
    case hour < 7.5:
      return {
        background: gradientFirstLightSky,
        ink: INK_DARK_ALPHA,
        textInk: INK_DARK,
      };
    case hour < 14.5:
      return {
        background: gradientHighNoonSky,
        ink: INK_DARK_ALPHA,
        textInk: INK_DARK,
      };
    case hour < 17:
      return {
        background: gradientAfternoonGoldSky,
        ink: INK_DARK_ALPHA,
        textInk: INK_DARK,
      };
    case hour < 18.5:
      return {
        background: gradientGoldenHourSky,
        ink: INK_DARK_ALPHA,
        textInk: INK_DARK,
      };
    case hour < 19.5:
      return {
        background: gradientSunsetFireSky,
        ink: INK_LIGHT_ALPHA,
        textInk: INK_LIGHT,
      };
    case hour < 20.5:
      return {
        background: gradientDuskVioletSky,
        ink: INK_LIGHT_ALPHA,
        textInk: INK_LIGHT,
      };
    default:
      return {
        background: gradientMidnightSky,
        ink: INK_LIGHT_ALPHA,
        textInk: INK_LIGHT,
      };
  }
}
