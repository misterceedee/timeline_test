// pathData.js
// Source artwork from SEM_PATH_1.svg, kept in its original coordinate space.
export const SRC_W = 1190.55;
export const SRC_H = 841.89;
export const SRC_D =
  "M0,416.8c42.87-20.7,85.42-43.02,122.32-72.96,39.84-31.56,71.47-70.27,108.17-106.02,31.94-30.91,67.48-61.48,105.9-83.03,91.46-52.92,182.55-23.01,235.25,65,14.14,23.88,24.25,50.77,31.66,77.88,21.47,78.31,22.21,163.36,45.61,241.33,16.91,56.16,47.56,116.77,100.59,145.07,74.03,37.26,142.9-28.35,195.33-75.98,37.79-34.6,71.11-73.76,109.52-106.9,40.31-35.39,87.81-61.22,136.2-84.39";

// scalePath is unchanged
// Scales every x,y pair in a path made only of M and c commands.
// ox/oy shift the start point; relative segments follow it automatically.
export function scalePath(d, sx, sy, ox = 0, oy = 0) {
  let i = 0;
  return d.replace(/-?\d*\.?\d+/g, (n) => {
    const isX = i % 2 === 0;
    const offset = i < 2 ? (isX ? ox : oy) : 0;
    i += 1;
    return (parseFloat(n) * (isX ? sx : sy) + offset).toFixed(2);
  });
}