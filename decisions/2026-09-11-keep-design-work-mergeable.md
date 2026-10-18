# Keep design work mergeable for engineers

Date: 2026-09-11
Status: active
Rules: R110, R16

## Quote

(Paraphrased from the owner's ruling; no verbatim words were recorded.) Visual and component layer only, with no API, data-model, auth, routing or payload change without asking; add UI primitives only through the library's own tool and never reinstall over an edited one; pin exact versions and commit the lockfile; one area per commit, with the message naming the area; report at every phase gate.

## Why

Design branches must stay small and reviewable so engineers can adopt them without untangling unrelated changes.

## Overrides

Nothing
