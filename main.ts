/**
 * @author Nicholas Sun
 * @version 1.0.0
 * @date 2025-11-20
 * @fileoverview This program rounds off and displays numbers.
 */

// Declaring variables
const first: number = 8.5467;
const second: number = 9.6382;
const third: number = 18.5146;
const fourth: number = 125.496;

// Printing
console.log(`${first.toFixed(3).padEnd(10)}${second.toFixed(5).padEnd(8)}${third.toFixed(1).padEnd(6)}${fourth.toFixed(1).padEnd(3)}`);
