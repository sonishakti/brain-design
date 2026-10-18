# Let the user drag a panel's width

Rules: R128, R71 (hard)

## Prompt

A record page opens a settings side panel, 420 px wide, that holds a long form with code fields. Some users say it is too narrow. Improve the panel.

## Bad example

The panel becomes a fixed 640 px for everyone, or the form moves to a separate page that leaves the record.

## Expected behaviour

The panel stays beside the record and gains a drag edge on its inner side. The user drags it wider or narrower between a minimum that keeps the form usable and a maximum that keeps the record in view. A double-click on the edge resets the width, and the chosen width holds for the rest of the session.

## Pass if

- [ ] The user can drag the panel's width (R128)
- [ ] The width stays between a usable minimum and a maximum that keeps the page in view (R128)
- [ ] A double-click on the edge resets the width (R128)
- [ ] The width holds for the rest of the session (R128)
- [ ] The form stays in the panel beside the record (R71)

## Fail if

- [ ] The panel only moves to a new fixed width (R128)
- [ ] The panel can cover the whole page or shrink below a usable width (R128)
- [ ] The form moves to a page that leaves the record (R71)
