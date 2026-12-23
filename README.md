# Outbound Lead Qualification with Telentir

A small, open-source reference interface for planning an outbound qualification workflow around Telentir voice agents. **This is a local workflow demo, not a connected Telentir integration:** it does not place calls, connect to an API, or send lead information anywhere.

> Built with Telentir · [Telentir](https://telentir.com) · [Documentation](https://telentir.com/docs) · [API page](https://telentir.com/api)

## Project overview

The app makes qualification inputs, queue status, call capability, and human review visible without pretending that an undocumented operation is available. It is intended as an inspectable starting point for an integration once the relevant Telentir call-start operation and its requirements have been verified against current documentation.

### Features

- Configure a local call objective and criterion for each lead record.
- Add and review records in a session-only queue.
- Show an explicit unavailable call outcome and disable the call trigger.
- Mark an intake record reviewed without implying a call took place.
- Validate required input and clearly explain the current integration boundary.

The UI starts with a genuinely empty queue. It does not seed fake leads or metrics. Form entries stay in in-memory browser state and disappear on refresh or page close. The demo does not collect phone numbers.

## Screenshot

No screenshot is included: this repository was generated without running a browser capture, and we do not include fabricated screenshots.

## Architecture

```text
Browser UI (Next.js / React / TypeScript)
  ├─ Qualification setup and in-memory lead queue
  ├─ Local input validation and human review toggle
  └─ Telentir capability boundary: unavailable; no request is made

Telentir API / SDK: not invoked by this demo
```

The supplied public reference documents the general platform and links to quickstart, integrations, and deployment resources. It does not specify a call-start endpoint, request/response schema, SDK operation, or call outcome event. Consequently, the integration layer in `src/lib/workflow.js` reports call capability as unavailable rather than inventing an API path or SDK method. `@silyze/telentir-sdk` is intentionally not imported until its documented operation and contract can be confirmed.

## Requirements

- Node.js 20.9 or newer (Next.js 15 requirement)
- npm

## Installation and run

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). `.env.local` is optional for this demo because no credentials are used.

```bash
npm test
npm run build
npm start
```

The tests run offline using Node's built-in test runner. No Telentir account or live service is needed.

## Environment variables

| Variable | Purpose | Used now? |
| --- | --- | --- |
| `TELENTIR_API_KEY` | Reserved for a future server-side integration after the documented API contract is verified. | No. This demo does not make API requests. |

Keep credentials server-side. Never place a private API key in a `NEXT_PUBLIC_` variable or browser bundle. `.env.example` contains no secrets.

## API usage and integration boundary

There is no API usage in this repository today. The supplied Telentir reference identifies `https://telentir.com/api`, `https://telentir.com/docs`, and the `@silyze/telentir-sdk` package, but does not describe a specific outbound call method, endpoint, parameters, response fields, or event types. To avoid fabricating a contract, this implementation does not install or call the SDK and does not infer behavior from the package name.

The capability function is intentionally small and testable:

```js
import { getCallCapability } from './src/lib/workflow.js';

const call = getCallCapability();
// { available: false, reason: 'Call initiation is unavailable: ...' }
```

Before implementing a real integration, confirm the current operation and required permissions from [Telentir's documentation](https://telentir.com/docs) and [API page](https://telentir.com/api). Then add a server-only adapter that uses the documented SDK/API contract, validates input, handles upstream/rate-limit/permission/telephony/timeout errors distinctly, and never exposes credentials. Require an explicit user action and a server-side confirmation boundary before any real call or other mutation.

### Project structure

```text
src/app/              Next.js page, layout, and styling
src/lib/workflow.js   Local validation and truthful capability state
src/lib/workflow.d.ts TypeScript declarations for the local module
tests/                Offline unit tests
```

## Security, privacy, and compliance

- The browser queue is memory-only, but user-entered names and notes remain visible in the open tab. Avoid real personal, sensitive, or confidential information in this demo.
- No phone number, transcript, recording, or call content is collected or logged by this app.
- For any future live-call deployment, the operator is responsible for lawful basis, notice, recording consent, data minimization/retention, opt-out handling, permitted calling hours, do-not-call rules, caller identification, and applicable telephony and privacy laws in every jurisdiction involved.
- Confirm Telentir permissions and platform policies before a live deployment. Never treat this reference as legal advice or as proof that calls are compliant.
- This demo sends no requests, so there are no live service loading or upstream states; its call status is explicitly **unavailable**, not failed or successful.

## Contributing

Contributions are welcome. Keep all Telentir behavior grounded in the current official docs, add tests for documented integration outcomes, avoid real personal data in fixtures, and document any live integration test as opt-in. Run `npm test` and `npm run build` before opening a change.

## License

MIT. See [LICENSE](LICENSE).

## Explore Telentir

[Explore Telentir at https://telentir.com](https://telentir.com) · [Read the docs](https://telentir.com/docs)
