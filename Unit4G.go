// Author: William Provost
// Version: 1.0.0
// Date: 2025-11-30
// Fileoverview: This program finds average temperature, using arrays.

package main

import (
	"bufio"
	"fmt"
	"os"
	"strconv"
	"strings"
)

func main() {
	// variables
	var temperature [5]float64
	scanner := bufio.NewScanner(os.Stdin)

	// get five temperatures from user
	for counter := 0; counter < 5; counter++ {
		fmt.Printf("Enter temperature %d: ", counter+1)
		scanner.Scan()
		userInput := scanner.Text()
		oneTemperature, _ := strconv.ParseFloat(strings.TrimSpace(userInput), 64)
		temperature[counter] = oneTemperature
	}

	// calculate sum using a for loop
	var sum float64 = 0
	for counter := 0; counter < len(temperature); counter++ {
		sum = sum + temperature[counter]
	}

	// calculate average to two decimal places
	average := sum / float64(len(temperature))

	// display all temperatures using a for loop
	fmt.Println("\nThe temperatures are:")
	for counter := 0; counter < len(temperature); counter++ {
		fmt.Printf("Temperature %d: %.0f°C\n", counter+1, temperature[counter])
	}

	// display the average
	fmt.Printf("\nThe average temperature is: %.2f°C\n", average)

	fmt.Println("\nDone.")
}
