# Unresolved Vulnerabilities in Secure Trading App

## Overview
This document lists the unresolved security vulnerabilities in the UI dependencies identified during development. These issues require attention in a future update cycle or in an environment where breaking changes can be safely applied.

## Vulnerabilities in UI Dependencies (Cypress)

- **debug (4.0.0 - 4.3.0)**: Regular Expression Denial of Service (ReDoS) - High Severity
  - Advisory: https://github.com/advisories/GHSA-gxpj-cx7g-858c
  - Fix: Requires updating Cypress to 4.12.1 (outside stated dependency range).

- **form-data (<2.5.4)**: Unsafe random function for boundary choice, potential DoS - Critical Severity
  - Advisory: https://github.com/advisories/GHSA-fjxv-7rqg-78g4
  - Fix: Requires updating Cypress to 4.12.1.

- **lodash (<=4.17.20)**: Multiple issues including Command Injection, Prototype Pollution, ReDoS - High Severity
  - Advisories: https://github.com/advisories/GHSA-35jh-r3h4-6jhm, https://github.com/advisories/GHSA-p6mc-m468-83gw, https://github.com/advisories/GHSA-29mw-wpgm-hmr9
  - Fix: Requires updating Cypress to 4.12.1.

- **minimist (<=0.2.3 || 1.0.0 - 1.2.5)**: Prototype Pollution - Critical Severity
  - Advisories: https://github.com/advisories/GHSA-vh95-rmgr-6w4m, https://github.com/advisories/GHSA-xvch-5gv4-984h
  - Fix: Requires updating Cypress to 4.12.1.

- **moment (<=2.29.3)**: Path Traversal and Inefficient Regular Expression Complexity - High Severity
  - Advisories: https://github.com/advisories/GHSA-8hfj-j24r-96c4, https://github.com/advisories/GHSA-wc69-rhjr-hc9g
  - Fix: Requires updating Cypress to 4.12.1.

- **qs (<6.14.1)**: ArrayLimit bypass leading to DoS via memory exhaustion - High Severity
  - Advisory: https://github.com/advisories/GHSA-6rw7-vpxm-498p
  - Fix: Requires updating Cypress to 4.12.1.

- **tmp (<=0.2.3)**: Arbitrary file/directory write via symbolic link - Severity Not Specified
  - Advisory: https://github.com/advisories/GHSA-52f5-9888-hmc6
  - Fix: Requires updating Cypress to 4.12.1.

- **tough-cookie (<4.1.3)**: Prototype Pollution - Moderate Severity
  - Advisory: https://github.com/advisories/GHSA-72xf-g2v4-qvf3
  - Fix: Requires updating Cypress to 4.12.1.

## Total Vulnerabilities
- **12 vulnerabilities**: 2 low, 1 moderate, 3 high, 6 critical.

## Resolution Plan
- Attempting further updates with `npm audit fix --force` did not resolve issues without breaking changes.
- Recommendation: Update Cypress to version 4.12.1 or higher in a controlled environment where breaking changes can be tested and mitigated.
- Alternative: Consider replacing Cypress with another E2E testing framework with fewer dependency issues if updates are not feasible.
