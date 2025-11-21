/**
 * @author Nicholas Sun
 * @version 1.0.0
 * @date 2025-11-20
 * @fileoverview This program rounds off and displays numbers.
 */

package main

import "fmt"

func main() {
	const first float64 = 8.5467
	const second float64 = 9.6382
	const third float64 = 18.5146
	const fourth float64 = 125.496

	fmt.Printf("%-10.3f%-8.5f%-6.1f%-3.1f\n", first, second, third, fourth)
}
