/**
 * @author William Provost
 * @version 1.0.0
 * @date 2025-11-30
 * @fileoverview This program finds average temperature, using arrays.
 */

// constants and variables
const temperature: number[] = new Array(5);

// get five temperatures from user
for (let counter = 0; counter < 5; counter++) {
  const userInput = prompt(`Enter temperature ${counter + 1}:`);
  const oneTemperature = parseFloat(userInput || "0");
  temperature[counter] = oneTemperature;
}

// calculate sum using a for loop
let sum = 0;
for (let counter = 0; counter < temperature.length; counter++) {
  sum += temperature[counter];
}

// calculate average to two decimal places
const average = (sum / temperature.length).toFixed(2);

// display all temperatures using a for loop
console.log('\nThe temperatures are:');
for (let counter = 0; counter < temperature.length; counter++) {
  console.log(`Temperature ${counter + 1}: ${temperature[counter]}°C`);
}

// display the average
console.log(`\nThe average temperature is: ${average}°C`);

console.log("\nDone.");
