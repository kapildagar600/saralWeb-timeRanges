const { mergetimeranges } = require("./mergeTimeRanges");

const ranges1 = [
  [1000, 2000],
  [2500, 4000],
  [3900, 4100],
  [8000, 9000],
  [9050, 9500],
];
const threshold1 = 200;

const ranges2 = [
  [0, 10],
  [15, 20],
  [25, 30]
];
const threshold2 = 4;

console.log(mergetimeranges(ranges1, threshold1));
console.log(mergetimeranges(ranges2, threshold2));