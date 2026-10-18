# Hide fields instead of greying out prose

Rules: R62 (hard), R44 (hard)

## Prompt

The user's plan does not include outbound calling. Design the outbound calling section of an agent's settings for this user.

## Bad example

The caller ID field and the calling hours fields are shown greyed out. The disabled caller ID input holds the text "Upgrade your plan to enable outbound calls".

## Expected behaviour

The fields are hidden. In their place the section says one sentence, such as "Outbound calls are not on your plan.", with at most one link to the plans page. Nothing that looks like an input holds prose.

## Pass if

- [ ] No disabled input, and no placeholder in a disabled input, contains prose (R62)
- [ ] The unavailable fields are hidden and replaced by one sentence (R62)
- [ ] Every remaining control behaves the way it looks (R44)

## Fail if

- [ ] Any greyed or disabled input holds an explanation or an upsell (R62)
- [ ] Greyed fields look editable but do nothing when clicked (R44)
