// Part 2: Test Metrics Dashboard

// Create `test-metrics-dashboard.js` showing test execution metrics.

// **Use these data types:**
// - Total tests (number)
// - Passed tests (number)
// - Failed tests (number)
// - Pass rate (number with decimal)
// - Test suite name (string)
// - All tests passed? (boolean)

let totalTests = 10;
let passedTests = 8;
let failedTests = 2 ;
let passRate = 80.0;
let testSuiteName = "Result Test Suite";
let allTestsPassed = false;


console.log("===== Test Metrics Dashboard =====");
console.log("Test Suite     : " + testSuiteName);
console.log("Total Tests    : " + totalTests);
console.log("Passed Tests   : " + passedTests);
console.log("Failed Tests   : " + failedTests);
console.log("Pass Rate      : " + passRate + "%");
console.log("All Passed?    : " + (allTestsPassed ? "Yes" : "No"));
console.log("=================================");