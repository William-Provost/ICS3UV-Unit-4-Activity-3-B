/**
 * @author William Provost
 * @version 1.0.0
 * @date 2025-11-30
 * @fileoverview This program finds average temperature, using arrays.
 */

// constants and variables
const temperature4: number[] = new Array(5);

// get five temperatures from user
for (let counter = 0; counter < 5; counter++) {
  const userInput = prompt(`Enter temperature ${counter + 1}:`);
  const oneTemperature4 = parseFloat(userInput || "0");
  temperature4[counter] = oneTemperature4;
}

// calculate sum using a for loop
let sum4 = 0;
for (let counter = 0; counter < temperature4.length; counter++) {
  sum4 += temperature4[counter];
}

// calculate average to two decimal places
const average4 = (sum4 / temperature4.length).toFixed(2);

// display all temperatures using a for loop
console.log('\nThe temperatures are:');
for (let counter = 0; counter < temperature4.length; counter++) {
  console.log(`Temperature ${counter + 1}: ${temperature4[counter]}°C`);
}

// display the average
console.log(`\nThe average temperature is: ${average4}°C`);

console.log("\nDone.");
