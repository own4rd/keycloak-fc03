# Keycloak Authentication Flow Examples

This repository contains a collection of examples demonstrating different Keycloak authentication flows:

*   **Authorization Code Flow**
*   **Implicit Flow**
*   **Hybrid Flow**
*   **Resource Owner Password Credentials Flow**

## Keycloak Setup

To run these examples, you need a running Keycloak server. The examples are configured to connect to a Keycloak instance at `http://localhost:8080`.

**Realm Configuration:**

The examples assume a realm named `fullcycle-ream`.

**Client Configuration:**

A client named `fc-client` is used across all examples. This client needs to be configured in your Keycloak realm as follows:

1.  **Standard Flow Enabled:** `ON` (for Authorization Code and Hybrid Flows)
2.  **Implicit Flow Enabled:** `ON` (for Implicit and Hybrid Flows)
3.  **Direct Access Grants Enabled:** `ON` (for Resource Owner Password Credentials Flow)
4.  **Valid Redirect URIs:**
    *   `http://localhost:3000/callback`
    *   `http://localhost:3000/*` (for general development)

## Project Setup

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd authentication-flow
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```
    This will install dependencies for the root project and the `implicit-flow` and `hybrid-flow` workspaces.

## Running the Examples

**Important Note:** All example applications are configured to run on port `3000`. You can only run one example at a time without modifying their `vite.config.ts` (for `implicit-flow` and `hybrid-flow`) or `src/index.ts` (for `authorization-code-flow` and `resource-owner`) files to use different ports.

### 1. Authorization Code Flow

This example demonstrates the Authorization Code Flow.

**To Run:**
```bash
npm run authorization-code
```

**Access:**
Open your browser to `http://localhost:3000/login`

### 2. Implicit Flow

This example demonstrates the Implicit Flow.

**To Run:**
```bash
npm run implicit
```

**Access:**
Open your browser to `http://localhost:3000`

### 3. Hybrid Flow

This example demonstrates the Hybrid Flow.

**To Run:**
```bash
npm run hybrid
```

**Access:**
Open your browser to `http://localhost:3000`

### 4. Resource Owner Password Credentials Flow

This example demonstrates the Resource Owner Password Credentials Flow.

**To Run:**
```bash
npm run resource-owner
```

**Access:**
Open your browser to `http://localhost:3000/login`
Then, provide a valid username and password from your Keycloak realm.
