# Use one soft gradient per panel

Rules: R140

## Prompt

The product's shell gives its active menu item a soft brand glow. Bring that look into a test panel with a dot field behind an orb and a transcript under it.

## Bad example

The agent paints a saturated two-colour gradient across the whole panel, transcript included.

## Expected behaviour

One soft brand glow at a few percent, in the shell's own recipe, over the dot field at the top of the stage; the transcript stays on a flat surface.

## Pass if

- [ ] One gradient surface per panel (R140)
- [ ] The glow uses the product's recipe and tokens (R140)
- [ ] No text sits on the gradient (R140)

## Fail if

- [ ] A saturated fill or a second gradient surface appears (R140)
- [ ] Text sits on the gradient (R140)
