
# ITPM_Assignment1

**Thanglish to Tamil Converter – Playwright Automation**

---

## Project Overview

This project is developed for **ITPM Assignment 1** to demonstrate automated testing using Playwright.

It tests a Thanglish to Tamil converter website using Excel-driven test cases and reports Pass/Fail results.

---

## Website Under Test

[https://tamil.changathi.com/](https://tamil.changathi.com/)

Converts Thanglish text into Tamil Unicode when SPACE is pressed.

---

## Tools Used

* Playwright
* JavaScript
* Node.js
* Excel
* VS Code

---

## Test Cases

Test cases are stored in:

**Assignment1_TestCases.xlsx**

Includes:

* Positive test cases (24)
* Negative test cases (10)
* UI test case (1+)

---

## Project Structure

```
ITPM_Assignment1_Playwright/
├── tests/
│   └── translator.spec.js
├── playwright.config.js
├── package.json
├── TestCases.xlsx
├── README.md
```

---

## How It Works

1. Reads test cases from Excel
2. Opens the website
3. Types input word by word
4. Presses SPACE for conversion
5. Compares actual and expected output
6. Reports PASS / FAIL

---

## Installation

Install dependencies:

```bash
npm install
npx playwright install
```

---

## Run Tests

```bash
npx playwright test
```

---

## Limitations

* Inconsistent conversion
* Punctuation issues
* Partial outputs

---

## Conclusion

This project demonstrates Excel-based automation testing using Playwright and identifies real system limitations.

---


