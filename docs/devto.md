---
title: "Building Outbound Lead Qualification with Telentir: Voice AI Boundaries and Production Edge Cases"
description: "A practical walkthrough of a local-first outbound qualification workflow, honest capability states, human review, privacy, and the integration details that must be verified before calls are enabled."
tags: ai, typescript, api, voice
---

# Building Outbound Lead Qualification with Telentir: Voice AI Boundaries and Production Edge Cases

Outbound voice automation is easy to sketch as a sequence: choose a lead, start a call, collect answers, and review the result. The hard part is making every state truthful. If an app displays a green “completed” badge after an undocumented request, or turns a timeout into “no answer,” an operator may make decisions using data that was never observed.

I built **Outbound Lead Qualification with Telentir** as a small reference interface for that workflow. It is intentionally a local-only demo. It does not place calls or make requests to Telentir. The supplied public reference identifies the [Telentir API page](https://telentir.com/api), [documentation](https://telentir.com/docs), and the `@silyze/telentir-sdk` package, but it does not describe a call-start operation, its input and output schema, or an outcome event. Rather than guess at any of those, this project draws the integration boundary in the UI and keeps call initiation unavailable.

That limitation is a useful engineering result: an honest boundary is more valuable than a convincing but invented SDK example.

## Start with what is observable

The app has three working local pieces. An operator can write a call objective, add a qualification record with a name, organization, criterion, and optional internal notes, then mark the intake record reviewed. The queue is held in React state only. Refreshing or closing the page clears it. There are no seed leads, simulated outcomes, phone numbers, transcripts, or success metrics.

Each lead displays the call outcome as “Unavailable — no call placed.” The trigger is visibly disabled and explains why. That wording matters: unavailable is not the same thing as pending, failed, or successful. No call was attempted, so there is no call result to report.

The local helper in `src/lib/workflow.js` makes this contract explicit:

```js
export function getCallCapability() {
  return {
    available: false,
    reason: 'Call initiation is unavailable: the supplied Telentir public reference does not document a call-start API or SDK method.',
  };
}
```

This is not a placeholder that quietly succeeds. It is a hard boundary that the interface can test and explain. The app validates required fields before adding a local record. It rejects oversized values and returns a human-readable error rather than silently truncating a qualification criterion.

## Why the SDK is not called here

The configured SDK package name is a starting point for research, not proof of an operation. The documentation material available for this project does not specify a method name, endpoint path, authentication shape, request fields, response fields, or event types for outbound initiation. I therefore did not import `@silyze/telentir-sdk` or write illustrative-looking calls whose validity cannot be established from the source material.

The project still provides a TypeScript/Next.js surface and a small integration-boundary module. When the official docs establish the required operation, a follow-up can add a server-only adapter using that documented contract. At that point, the adapter should be responsible for credentials, validation, permissions, timeout handling, and preserving raw outcome distinctions. The browser should call only an application-owned server route after an explicit operator action; it should never receive a private Telentir key.

The key is listed in `.env.example` only as a reserved future configuration variable. This version does not read it. Keeping a variable in an example file does not make an integration live.

## A workflow should make consent and review visible

A qualification checklist is more useful when it describes what a person needs to verify, not when it implies that an AI call has already resolved the question. In the demo, each local record includes one required qualification criterion. The objective is editable, but the UI labels it as a planning note that is not sent anywhere.

The review button marks the **intake record** as reviewed. It does not claim a conversation was reviewed or that a qualification outcome was reached. That distinction prevents the human-review feature from manufacturing a result simply because someone clicked a control.

For a future live system, an explicit user action must precede every call or other business-system mutation. A production workflow also needs to show the action's target and intent, account for authorization and permission failures, and make it possible to stop or review the process. Those behaviors depend on the real API contract and product policy; this local demo deliberately does not model a live request.

## Reliability means keeping states separate

Voice workflows cross multiple boundaries: local validation, application authorization, provider request, telephony execution, and result delivery. A robust implementation should avoid compressing them into one boolean. At minimum, it should distinguish:

- **Invalid input:** required local fields do not pass validation; no request is sent.
- **Permission failure:** the caller is not authorized to perform the documented action.
- **Rate limiting:** the upstream service says the request cannot proceed yet; apply only documented retry guidance.
- **Timeout:** the client did not receive a response in time. The final call state may be unknown, so blindly retrying could create a duplicate action.
- **Telephony or upstream failure:** report the observed failure without converting it to a normal outcome.
- **Pending or unknown:** a request was accepted or attempted but a final outcome is not yet known, if the documented API exposes those conditions.
- **Unavailable:** the capability is not configured or not documented in the implementation. No call was made.
- **Success:** report only a success the actual documented response supports.

The downstream call states cannot be implemented against invented event names or response fields. Until a documented call contract is in place, this app has an unavailable state rather than fictional loading, retry, or result states. It also has no service loading indicator because it makes no service request. The empty queue is real and locally observable.

For production, retries deserve special care. A client-side timeout does not prove the upstream action failed. Before retrying an outbound operation, an implementation needs documented idempotency or status-reconciliation behavior. If the public contract does not provide that, the user experience should preserve an unknown state and route the record to human review instead of creating a second call by assumption.

## Privacy is part of the interface design

The app avoids collecting phone numbers because it cannot use them for any verified operation. Notes are optional and visibly local, but a person can still type sensitive information into them. The queue lives in the browser tab until it is closed, so users should not enter real personal or confidential information into this demo. No API key, full phone number, transcript, recording, or customer data is logged by the app.

A real deployment has responsibilities this reference cannot discharge. Operators need to establish a lawful basis, give appropriate notice, obtain recording consent where required, limit and protect retained data, honor opt-outs and do-not-call requirements, respect calling-hour rules, and use appropriate caller identification. Requirements vary by jurisdiction and campaign. Consult qualified counsel and verify Telentir's applicable policies before enabling live calls. This repository is technical reference material, not legal advice or a compliance certification.

Credentials belong in server-only environment variables and must never be exposed through `NEXT_PUBLIC_` variables or client-side code. The reserved `TELENTIR_API_KEY` in the example file is blank and unused. If an actual integration is added, logging should avoid API keys, full phone numbers, sensitive transcripts, and unnecessary customer details by default.

## Running the reference locally

The project uses Next.js, React, and TypeScript. It has no live-service dependency and its unit tests run offline:

```bash
npm install
npm test
npm run build
npm run dev
```

The tests exercise required-field validation, trimming and creation of local queue records, oversized-input rejection, and the unavailable-call capability state. There is no fake transport response because there is no documented request contract to mock. Once an integration is based on an official documented operation, tests should mock it at the transport boundary and cover both success and error behavior without needing live credentials.

## The next step is documentation, not guesswork

A useful outbound qualification interface can be built before calling is enabled. It can make the queue inspectable, collect a clear objective, distinguish human review from automation, and communicate that the call capability is unavailable. That groundwork does not require pretending to have a live integration.

The next implementation step is to confirm the exact outbound operation, required permissions, data contract, and outcome model in the current [Telentir documentation](https://telentir.com/docs) and [API reference](https://telentir.com/api). Then the adapter, server-side security, explicit call confirmation, and state-specific tests can be added against evidence rather than assumptions.

The repository is **`telentir-outbound-qualification-demo`**. It is a local project name; no public GitHub URL has been assigned, so this article does not claim a published repository link. Explore [Telentir](https://telentir.com) for the platform and official resources.
