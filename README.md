# PCC Shared Core

Provisional, dependency-free TypeScript contracts and generic presentation tokens for independently owned consumers. No runtime service, database, provider credentials or package publication is included.

## Local prototype checks

With Node.js 22 and TypeScript 5.8.3 installed locally:

```sh
tsc -p tsconfig.json
node --test tests/*.test.cjs
```

This is a foundation contract candidate, not a released package. Consumers must agree the wire format, pin an exact reviewed revision and verify compatibility before adoption. Runtime validation of domain payloads belongs at the receiving boundary. See [contract notes](docs/CONTRACTS.md).
