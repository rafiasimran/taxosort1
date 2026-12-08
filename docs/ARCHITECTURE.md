# TaxoSort v3 architecture

```mermaid
flowchart TD
 A[Course titles] --> B[Input parsing and validation]
 B --> C[Local deterministic classifier]
 B --> D[Optional private server endpoint]
 D --> E[Configured AI provider]
 E --> F[Response validation]
 C --> G[Human review]
 F --> G
 G --> H[Filtered CSV or JSON export]
```

React and TypeScript handle the workspace; core.ts contains classification and export logic. The public local mode requires no provider credentials. The optional API accepts bounded batches and requires explicit consent and a private access token. No persistence or direct LMS integration is implemented. Distributed rate limiting and independent evaluation remain future work.
