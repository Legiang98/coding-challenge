# AWS Serverless Architecture: Todo Application

This project is a minimal, secure, and production-ready Serverless Todo application built using AWS services. It demonstrates the modern "Authorization Code Flow with PKCE" for authentication and a decoupled frontend/backend architecture.

## 🚀 Key Improvements & Refactoring

### 1. Authentication Flow (OIDC + Cognito)
- **Library**: Switched to `oidc-client-ts` for a robust, documentation-standard OIDC implementation.
- **Flow**: Implemented **Authorization Code Flow with PKCE**, replacing the insecure Implicit Flow.
- **Seamless Redirect**: Refactored the app to handle the Cognito callback on the root (`/`) path, eliminating the need for a separate `callback.html`.
- **Merged Logic**: Consolidated `main.js` and `app.js` into a single, maintainable frontend logic file.

### 2. Backend Security (API Gateway + JWT)
- **HTTP API (v2)**: Migrated to AWS HTTP API for better performance and lower latency.
- **JWT Authorizer**: Secured the backend using a native JWT Authorizer tied to the Cognito User Pool Client ID.
- **Payload Format 2.0**: Upgraded the integration to Payload Format 2.0 to support modern `routeKey` and clean JWT claim extraction in Lambda.

### 3. Critical Fixes & Debugging
- **Clock Skew Handling**: Added logic to `app.js` to prevent infinite reload loops caused by minor time differences between the client and AWS servers.
- **Authorization Header**: Standardized the use of `Bearer <token>` in frontend requests to match API Gateway expectations.
- **Route Key Mapping**: Fixed a 404 error where the Lambda handler couldn't find the `routeKey` due to a mismatch in API Gateway payload versions.

## 🏗️ Architecture Stack
- **Frontend**: Static HTML/CSS/JS hosted on **S3** + **CloudFront**.
- **Auth**: **AWS Cognito** (User Pool & Hosted UI).
- **API**: **AWS API Gateway** (HTTP API v2).
- **Compute**: **AWS Lambda** (Node.js 20.x).
- **Database**: **AWS DynamoDB** (SingleTable design).
- **Infra**: **Terraform** for full Infrastructure as Code (IaC).

## 📊 Architecture Diagram

You can generate a visual diagram of this architecture using the included Python script.

### Prerequisites
- Python 3.x
- [Graphviz](https://graphviz.org/download/) installed on your system.
- Python `diagrams` library:
  ```bash
  pip install diagrams
  ```

### Generate Diagram
Run the following command in the root folder:
```bash
python generate_diagram.py
```
This will create an `architecture_diagram.png` file in the same directory.

![Architecture Diagram](architecture_diagram.png)

## 🛠️ How to Deploy

1. **Backend**:
   ```bash
   cd terraform
   terraform apply -auto-approve
   ```
2. **Frontend Invalidation** (to see changes instantly):
   ```bash
   aws cloudfront create-invalidation --distribution-id <DISTRIBUTION_ID> --paths "/*"
   ```

## 🔍 Troubleshooting: 401 Unauthorized

If you encounter `401 Unauthorized` errors after logging in, check the following common causes:

### 1. Clock Skew (Most Common)
- **The Issue**: Your system's local time is slightly ahead of AWS servers. Cognito issues a token with an `iat` (Issued At) time in the "future" relative to API Gateway.
- **The Fix**: Wait **1-2 minutes** on the page without refreshing. The `app.js` is programmed *not* to force logout on 401s, allowing the time to synchronize.

### 2. Token Type (ID Token vs Access Token)
- **The Issue**: Sending the `access_token` instead of the `id_token`.
- **The Fix**: Ensure your API calls use `user.id_token`. Our API Gateway is configured with the **Client ID** as the audience, which is present in the ID Token but not the Access Token.

### 3. "Bearer" Prefix in HTTP API
- **The Issue**: Older REST APIs automatically handle the `Bearer ` prefix, but **HTTP APIs (v2)** with a raw JWT Authorizer may reject the string if it includes the prefix.
- **The Fix**: The current implementation includes the `Bearer ` prefix. If using a custom Lambda Authorizer or a different Gateway type, verify if the prefix should be removed.

### 4. API Gateway Payload Format
- **The Issue**: Mismatch between Payload Format 1.0 (REST style) and 2.0 (HTTP style).
- **The Fix**: This project is explicitly set to **Payload Format 2.0**. Ensure your Lambda handler looks for claims at `event.requestContext.authorizer.jwt.claims`.

## 📝 Credentials for Testing
- **URL**: `https://d3nlfbawp5wv0e.cloudfront.net`
- **Username**: `giang_dev`
- **Password**: `Giang@123`
