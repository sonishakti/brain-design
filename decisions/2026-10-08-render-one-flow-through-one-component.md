# Render one flow through one component

Date: 2026-10-08
Status: active
Rules: R147

## Quote

"The Add your key section doesn't match the creation flow from the Secrets page. That modal has Select set but that is missing here. Why? I thought you would configure a flow or logic that opens the same modal in both places. It is one feature, why have two different designs for it? Fix this at your logic level so that such things are componentized at flows level."

## Why

The Secrets page's Create secret form gained a Set picker on 6 Oct; the builder's Add your key dialog was a separate component from 29 Sep and never got it. The canonical table guarded surfaces (one picker, one badge) but not flows, so the two copies drifted. One `SecretForm` in one `SecretDialog`, opened by both doors with their context as props, and a guard test that fails on a second copy, make the drift impossible.
