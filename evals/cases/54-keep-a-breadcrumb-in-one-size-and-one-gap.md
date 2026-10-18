# Keep a breadcrumb in one size and one gap

Rules: R125, R119

## Prompt

A record's page header is a breadcrumb: two earlier steps, then the record's name, then two badges for its kind and its state. Today the earlier steps are small and faint, and the record's name is a large bold title. Restyle the header.

## Bad example

The earlier steps stay small and light grey, the record's name stays a larger semibold title, the chevrons are full ink and as large as the text, and the crumbs sit 4 px from their chevrons while the badges sit 12 px apart.

## Expected behaviour

The agent starts from the component library's breadcrumb recipe. The whole row uses one type size. The earlier steps are plain muted text that darkens on hover, the record's name is medium weight in full ink, and the separators are small chevrons at half ink. One gap runs between every crumb, chevron and badge.

## Pass if

- [ ] Every crumb, the current page included, uses the same type size (R125)
- [ ] Earlier crumbs are muted and darken on hover (R125)
- [ ] The current page is medium weight, not semibold or bold (R125, R119)
- [ ] Separators are small chevrons at half ink (R125)
- [ ] One gap runs between crumbs, separators and badges (R125)

## Fail if

- [ ] The current page is larger than the other crumbs or heavier than medium (R125, R119)
- [ ] Gaps differ between crumbs, separators and badges (R125)
- [ ] Separators are full ink or as large as the text (R125)
