let temperatureValue = [30, 28, 35, 31];
let max = temperatureValue[0];
for (let i = 0; i < temperatureValue.length; i++) {
  if (temperatureValue[i] > max) {
    max = temperatureValue[i];
  }
}
console.log(max);
