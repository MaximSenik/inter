# Security Test Plan for Secure Trading App

## Overview
This document outlines the security testing strategy for the secure trading app, focusing on protecting the API and data handling mechanisms against common vulnerabilities.

## Test Scenarios

### 1. API Security
- **Test Case 1.1**: Test for SQL Injection vulnerabilities in API endpoints.
  - **Steps**: Send malicious input (e.g., ' OR '1'='1) to API endpoints like stock addition.
  - **Expected Result**: API rejects malicious input, no unauthorized access or data leakage.
- **Test Case 1.2**: Test for Cross-Site Scripting (XSS) vulnerabilities.
  - **Steps**: Inject script tags or malicious payloads in API inputs/outputs.
  - **Expected Result**: API sanitizes input/output, no script execution possible.
- **Test Case 1.3**: Test for Authentication/Authorization bypass.
  - **Steps**: Attempt to access protected endpoints without credentials or with invalid tokens.
  - **Expected Result**: API returns 401/403 status, access denied.

### 2. Data Handling Security
- **Test Case 2.1**: Test for data encryption in transit.
  - **Steps**: Use tools like Wireshark to inspect API traffic for unencrypted data.
  - **Expected Result**: All data transmitted over HTTPS, no plaintext sensitive data.
- **Test Case 2.2**: Test for secure storage of sensitive data.
  - **Steps**: Check configuration files and environment variables for hardcoded credentials.
  - **Expected Result**: No hardcoded credentials, sensitive data stored in secure environment variables.

### 3. Dependency Security
- **Test Case 3.1**: Scan for known vulnerabilities in dependencies.
  - **Steps**: Use tools like `npm audit` for Node.js and `pipdeptree` or `safety` for Python dependencies.
  - **Expected Result**: Identify and mitigate known vulnerabilities, update dependencies where possible.

## Tools and Setup
- **Testing Tools**: OWASP ZAP for API security testing, Burp Suite for manual testing, static analysis tools for code scanning, dependency checkers like `npm audit`.
- **Environment**: Requires running instances of API and UI for dynamic testing, full codebase access for static analysis.

## Notes
- Current environment limitations may restrict dynamic security testing.
- Unresolved vulnerabilities in UI dependencies (Cypress-related) are documented and require future updates in a suitable environment.
- Security tests should be conducted in a controlled environment to avoid unintended exposure of vulnerabilities.
