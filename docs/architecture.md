# Integration boundary

The supplied Telentir reference confirms the public documentation and API page URLs and names the `@silyze/telentir-sdk` package. It does not document a call initiation operation or a request/response contract. This repository therefore does not invoke the API or SDK.

`src/lib/workflow.js` provides local input validation, queue-record construction, and an explicit unavailable capability result. Keep the application honest until the current official docs specify the operation and its permissions. Any future adapter must stay server-side, require an explicit user action for calls/mutations, avoid logging secrets or full phone numbers, and preserve distinct error and unknown states.
