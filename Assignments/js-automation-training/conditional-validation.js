// **Requirements:**
// 1. Create a variable `email` with value `"testuser@example.com"`
// 2. Write an if-else statement that:
//    - Checks if email contains both `@` AND `.`
//    - If yes, print: `"✅ Valid email format"`
//    - If no, print: `"❌ Invalid email format"`

let email = "testuser@example.com";

if(email.includes("@") && email.includes("-")){
    console.log("✅ Valid email format");
}
else{
    console.log("❌ Invalid email format");
}

// ## Exercise 2: Test Result Categorizer

// **Scenario:** Your test framework returns different status codes. You need to display appropriate messages.

// **Requirements:**
// 1. Create a variable `testResult` with value `"PASSED"`
// 2. Write an if-else-if statement that handles:
//    - `"PASSED"` → Print: `"✓ Test passed successfully"`
//    - `"FAILED"` → Print: `"✗ Test failed - check logs"`
//    - `"SKIPPED"` → Print: `"⊘ Test skipped"`
//    - Anything else → Print: `"? Unknown test status"`

let testResult = "FAILED";
if (testResult==="PASSED"){ console.log("✓ Test passed successfully");}
else if (testResult==="FAILED"){ console.log("✗ Test failed - check logs");}
else if (testResult==="SKIPPED"){ console.log("⊘ Test skipped");}
else{ console.log("? Unknown test status")}

// ## Exercise 3: Password Strength Checker

// **Scenario:** Validate password strength for test user creation.

// **Requirements:**
// 1. Create a variable `password` with value `"Test@123"`
// 2. Write an if-else-if statement that checks password length:
//    - Less than 6 characters → `"❌ Weak password - too short"`
//    - Less than 10 characters → `"⚠️ Medium password strength"`
//    - 10 or more characters → `"✅ Strong password"`

let password="Test@12345";
if(password.length<6){console.log("❌ Weak password - too short")}
else if (password.length<=10){console.log("⚠️ Medium password strength")}
else{console.log("✅ Strong password")}

// ## Exercise 4: Test Score Grading

// **Scenario:** Convert test automation scores to letter grades.

// **Requirements:**
// 1. Create a variable `score` with value `85`
// 2. Write an if-else-if statement that assigns grades:
//    - 90 or above → `"Grade: A (Excellent)"`
//    - 80-89 → `"Grade: B (Good)"`
//    - 70-79 → `"Grade: C (Average)"`
//    - 60-69 → `"Grade: D (Pass)"`
//    - Below 60 → `"Grade: F (Fail)"`

let score=59;
if(score>=90){console.log("Grade: A (Excellent)")}
else if(score>=80 && score<=89){console.log("Grade: B (Good)")}
else if(score>=70 && score<=79){console.log("Grade: C (Average)")}
else if(score>=60 && score<=69){console.log("Grade: D (Pass)")}
else{console.log("Grade: F (Fail)")}

// ## Exercise 5: Early Return Pattern

// **Scenario:** Refactor a nested validation function to use guard clauses.

// **Part A — Understand the nested version:**
// ```javascript

// **Part B — Rewrite using early return (guard clauses):**
// - Check each error condition first and return immediately
// - The happy path should be the last line

// **Test with:** `(null, 3)`, `("PASSED", -1)`, `("PASSED", 15)`, `("PASSED", 2)`

// **Expected Output (same for both versions):**
// ```
// Error: No result
// Error: Negative duration
// Error: Duration too long
// Valid: PASSED in 2s

function checkTestData(result, duration) {
    if (result !== null) {
        if (duration >= 0) {
            if (duration <= 10) {
                return "Valid: " + result + " in " + duration + "s";
            } else {
                return "Error: Duration too long";
            }
        } else {
            return "Error: Negative duration";
        }
    } else {
        return "Error: No result";
    }
}
console.log (checkTestData(null, 3));
console.log (checkTestData("PASSED", -1));
console.log (checkTestData("PASSED", 15));
console.log (checkTestData("PASSED", 2));


// ## Exercise 6: Switch — Basic Value Matching

// **Scenario:** Exercise 2 used if-else-if to handle test results. Rewrite it using `switch` and notice how much cleaner it reads when matching one variable against several fixed values.

// **Requirements:**
// 1. Create a variable `testResult` with value `"FAILED"`
// 2. Use a `switch` statement to print:
//    - `"PASSED"` → `"✓ Test passed successfully"`
//    - `"FAILED"` → `"✗ Test failed - check logs"`
//    - `"SKIPPED"` → `"⊘ Test skipped"`
//    - `"PENDING"` → `"⏳ Test pending - not yet run"`
//    - anything else → `"? Unknown test status"`

let testResults ="PENDING";

switch (testResults){
case "PASSED":
    console.log("✓ Test passed successfully");
    break;
case "FAILED":
    console.log("✗ Test failed - check logs");
    break;
case "SKIPPED":
    console.log("⊘ Test skipped");
    break;
case "PENDING":
    console.log("⏳ Test pending - not yet run");
    break;
    }

// =======================================================

// ## Exercise 7: Switch — Grouping Cases (Multiple Cases, One Outcome)

// **Scenario:** Map HTTP status codes to categories. Some codes share the same message — use fall-through to group them.

// **Requirements:**

// ```javascript
let statusCode = 1000;

switch (statusCode) {
    case 200:
        console.log("✅ 200 OK — request successful"); 
        break;
    case 201:
       console.log("✅ 201 Created — resource created");
        break;
    case 400:
    case 401:
    case 403:
       console.log("❌ Client error — check your request");
        // (400, 401, and 403 all print the same message — intentional fall-through)
        break;
    case 404:
        console.log("❌ 404 Not Found — endpoint does not exist");
        break;
    case 500:
    case 502:
    case 503:
        console.log("🔥 Server error — backend issue");
        break;
    default:
        console.log("? Unknown status code: " + statusCode);
}
// ```

// **Test with:** `200`, `201`, `400`, `401`, `403`, `404`, `500`, `502`, `503`, `418`

// **Key concept:** When multiple `case` labels appear with no `break` between them, they all fall through to the same block. This is the **only** intentional use of fall-through.


//=====================================================================
// ## Exercise 8: Switch with Expressions

// `switch` compares using `===`. So you can switch on **any expression** that produces a value — not just a plain variable.

// ### 8a: Switch on a computed value (grade buckets)

// Instead of `if (score >= 90)` chains, compute the "tens digit" and switch on that:

// ```javascript
console.log("============================== Assignment 8a ==============================");
let scores = 59.9;

// Math.floor(85 / 10) = 8  → maps to grade B
switch (Math.floor(scores/10)){
    case 10:
    case 9:
        console.log("Grade A (Excellent)");
        break;
    case 8:
        console.log("Grade B (Good)");
        break;
    case 7:
        console.log("Grade C (Average)");
        break;
    case 6:
        console.log("Grade D (Pass)");
        break;
    default:
        console.log("Grade F (Fail)");

}
// ```

// **Test with scores:** `100`, `95`, `85`, `75`, `65`, `55`

// **Why `case 10` and `case 9` are grouped:** A score of 100 gives `Math.floor(100/10) = 10`, so it needs its own case that falls through to the grade A block.

console.log("============================== Assignment 8b ==============================");

// ### 8b: Switch on `true` — range matching with expressions

// When you need range checks but want switch style, switch on the literal `true` and put the condition in each `case`:

// ```javascript

let duration = 0.5;  // test duration in seconds

switch (true) {
    case duration < 1:
        console.log("⚡ Very fast test");
        break;
    case duration < 3:
        console.log("✅ Fast test");
        break;
    case duration < 6:
        console.log("⚠️ Acceptable — consider optimising");
        break;
    default:
        console.log("🐢 Slow test — needs attention");
}
// ```

// **Test with durations:** `0.5`, `2`, `4`, `8`

// **Note:** `switch(true)` works because each `case` expression evaluates to `true` or `false`. The first `case` that equals `true` wins. Use this sparingly — if-else-if is often clearer for ranges.

console.log("============================== Assignment 8c ==============================");

// ### 8c: Tricky questions — predict the output before running

// **Snippet A — what prints?**
// ```javascript
let priority = "high";

switch (priority) {
    case "High":
        console.log("Urgent");
        break;
    case "high":
        console.log("Also urgent");
        break;
}

// ```
// What does this show? Why? (Hint: `switch` uses `===`)

// **Snippet B — what prints?**
// ```javascript
let x = 2;

switch (x) {
    case 1:
        console.log("one");
        break;
    case 2:
        console.log("two");
        break;
    case 3:
        console.log("three");
        break;
    default:
        console.log("other");
}
console.log("============================== Assignment Additional ==============================");

// ## Additional Challenges

// ### Challenge: Complete Test User Validation

// **Scenario:** Complete test user validation before creating test data.

// **Requirements:**
// Create a validation function that checks:
// 1. Username is not empty
// 2. Password is not empty
// 3. Password is at least 8 characters
// 4. Email contains `@` and `.`

// ```javascript
// function validateTestUser(username, password, email) {
//     console.log("Validating test user data...\n");


//     // Write your if-else-if logic here
//     // Check each condition and return appropriate message
// }

// // Test it
// let result = validateTestUser("testuser", "Test@123", "test@example.com");
// console.log(result);
// ```

// **Expected Output:**
// ```
// Validating test user data...

// Username: testuser ✓
// Password: Test@123 ✓
// Email: test@example.com ✓

// ✅ All validations passed - User data ready!
// ```

// **If validation fails:**
// ```
// Validating test user data...

// ❌ Error: Password must be at least 8 characters
// ```

function validateTestUser(username, password, email){
    console.log("Validating test user data...\n");
    if (username.trim()===""){ return "❌ Error : Username can't be empty";}
    else { console.log(`Username : ${username}`); }

    if(password.trim()==="") {return "❌ Error : Password can't be empty";}
    else if(password.length<8){ return "❌ Error : Password must be atleast 8 character";}
    else {console.log( `Password : ${password}`);}

    if (!email || !email.includes("@") || !email.includes(".")){
            return "❌ Error : InValid Email format";
        } else {
            console.log(`Email: ${email} ✓`);
        } 

        return "✅ All validations passed - User data ready!";
    }

let result = validateTestUser("Test1", "Test@1234", "test@example.com");
console.log(result);