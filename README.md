# AI-Powered Playwright Test & Bug Assistant

An AI-powered QA Automation tool built with **Node.js** and the **Google Gen AI SDK (`@google/genai`)** using **`gemini-3.5-flash-lite`**. It helps QA engineers debug failed Playwright tests faster and automatically generate test suites from plain-text requirements.

## Features

1. **Bug Root-Cause Analyzer (`ai-helper.js`)**
   - Reads Playwright error logs from `error.txt`.
   - Uses Gemini AI to identify the root cause and provide exact code fixes.

2. **Automated Test Case Generator (`generate-tests.js`)**
   - Reads feature requirements from `requirement.txt`.
   - Generates clean Playwright JavaScript test cases covering positive, negative, edge cases, and navigation flows.

## Project Structure

```text
ai-playwright-assistant/
├── ai-helper.js         # Bug root-cause analyzer script
├── generate-tests.js    # Automated test case generator script
├── error.txt            # Sample Playwright error log
├── requirement.txt      # Sample feature requirement
├── package.json         # Project dependencies
├── .gitignore           # Excludes .env and node_modules
└── README.md            # Project documentation
