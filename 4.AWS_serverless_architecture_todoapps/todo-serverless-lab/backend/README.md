# Todo Serverless Backend

This is a minimal serverless backend for a Todo application.

## Prerequisites
- Node.js 20.x

## Structure
- `src/handler.js`: Main Lambda entry point.
- `src/routes/`: Route handling logic.
- `src/services/dynamoService.js`: DynamoDB interactions.
- `src/utils/response.js`: HTTP Response formatting.

## Deployment
This backend is designed to be bundled by Terraform. 
Before applying Terraform, install dependencies:
```bash
npm install
```
Then run `terraform apply` in the `terraform` directory. Terraform's `archive_file` will zip the backend excluding the `node_modules` because AWS SDK v3 is provided in the Node.js 20 runtime. However, if third-party modules are added (like `uuid`), you must include them in the zip (adjust `archive_file` excludes).

*Correction for this lab:* `uuid` is external, so we MUST run `npm install` and ensure `node_modules` IS packaged.
Let me modify `lambda.tf` slightly if needed, but for now just use `crypto.randomUUID()` to avoid dependencies entirely and keep the deployment clean without `node_modules`. I will refactor `dynamoService.js` to use Node's built-in `crypto` so we don't need `uuid`.
