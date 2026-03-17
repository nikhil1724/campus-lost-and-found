# Upgrade Plan: Campus Lost and Found Backend (20260317113518)

- **Generated**: 2026-03-17 17:05:53 +05:30
- **HEAD Branch**: main
- **HEAD Commit ID**: N/A (repository has no initial commit yet)

## Available Tools

**JDKs**
- JDK 21: **<TO_BE_INSTALLED>** (required by Step 1 and used by Steps 3-4)
- JDK 25.0.2: C:\Program Files\Eclipse Adoptium\jdk-25.0.2.10-hotspot\bin (available for baseline verification in Step 2)

**Build Tools**
- Maven 3.9.12: C:\Program Files\Apache\maven\apache-maven-3.9.12\bin
- Maven Wrapper: Not present

## Guidelines

- Upgrade Java runtime to LTS Java 21 using Java upgrade tooling workflow.

## Options

- Working branch: appmod/java-upgrade-20260317113518
- Run tests before and after the upgrade: true

## Upgrade Goals

- Upgrade Java from 17 to 21.

### Technology Stack

| Technology/Dependency | Current | Min Compatible | Why Incompatible |
| --------------------- | ------- | -------------- | ---------------- |
| Java | 17 | 21 | User requested Java 21 LTS target |
| Spring Boot | 3.1.0 | 3.3.x | Spring Boot 3.1 line predates Java 21 support hardening; upgrade to a Java 21-friendly minor line |
| Maven | 3.9.12 | 3.9.0 | Already compatible |
| maven-compiler-plugin | inherited | 3.11.0 | Java 21 compilation should use release-aware modern compiler plugin configuration |
| spring-boot-maven-plugin | inherited from parent | parent-compatible | Plugin version follows Spring Boot parent; update parent to keep plugin stack aligned |
| mysql-connector-j | 8.2.0 | 8.2.0 | Compatible |
| jjwt | 0.11.5 | 0.11.5 | Compatible |

### Derived Upgrades

- Upgrade Spring Boot parent from 3.1.0 to 3.3.x to align with Java 21 runtime and plugin ecosystem support.
- Update Java compiler settings from source/target 17 to release 21 for correct bytecode and API targeting.
- Pin maven-compiler-plugin to a Java 21-capable version (3.13.0) to avoid inherited-version ambiguity.

## Upgrade Steps

- **Step 1: Setup Environment**
  - **Rationale**: JDK 21 is required and currently missing on this machine.
  - **Changes to Make**:
    - [ ] Install JDK 21 via upgrade tooling.
    - [ ] Verify JDK 21 is discoverable.
  - **Verification**:
    - Command: list installed JDKs and confirm JDK 21 path.
    - Expected: JDK 21 available for build execution.

- **Step 2: Setup Baseline**
  - **Rationale**: Capture compile and test baseline before code changes.
  - **Changes to Make**:
    - [ ] Run baseline compile (including test compile).
    - [ ] Run baseline tests.
  - **Verification**:
    - Command: `mvn -q clean test-compile` then `mvn -q clean test`
    - JDK: JDK 25.0.2 (current available JDK)
    - Expected: Record compile result and baseline test pass rate.

- **Step 3: Upgrade Build Configuration to Java 21**
  - **Rationale**: Apply Java runtime and framework compatibility updates needed for Java 21 target.
  - **Changes to Make**:
    - [ ] Update `java.version` to 21.
    - [ ] Upgrade Spring Boot parent from 3.1.0 to 3.3.x.
    - [ ] Update compiler configuration to `release` 21.
    - [ ] Pin `maven-compiler-plugin` to 3.13.0.
  - **Verification**:
    - Command: `mvn -q clean test-compile`
    - JDK: JDK 21
    - Expected: Compilation success for main and test code.

- **Step 4: Final Validation**
  - **Rationale**: Confirm all upgrade goals and quality gates are fully met.
  - **Changes to Make**:
    - [ ] Validate target versions in `pom.xml`.
    - [ ] Resolve any remaining compile issues.
    - [ ] Run full test suite and fix all failures.
  - **Verification**:
    - Command: `mvn -q clean test`
    - JDK: JDK 21
    - Expected: Compilation success and 100% tests passing.

## Key Challenges

- **No initial git commit in repository**
  - **Challenge**: `git stash` and commit-id tracking are limited before first commit exists.
  - **Strategy**: Continue with local tracked file changes and use `N/A` commit references until repository history exists.
- **Spring Boot minor-line alignment for Java 21**
  - **Challenge**: Current Spring Boot 3.1.0 may create friction with Java 21 toolchain behavior.
  - **Strategy**: Upgrade parent to a Java 21-compatible 3.3.x line with minimal code surface change.
