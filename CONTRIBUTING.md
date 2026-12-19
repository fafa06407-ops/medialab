# Contributing

Small changes are welcome. A good first contribution might clarify an Arabic instruction, improve keyboard navigation or add a practical filmmaking example.

## Propose a change

1. Open an issue describing what a student is trying to do and how the current toolkit behaves.
2. Work in a branch of your fork. Keep the app usable offline from a single HTML file.
3. Use `t(english, french, arabic)` for visible strings. Keep existing resource IDs stable so saved items still work. Append new resources to the catalog and register their illustration and handler.
4. Use your own examples and artwork. Avoid personal details, private footage and material you cannot redistribute.
5. Run `node --test check.mjs` and the relevant browser checks below. Open a pull request describing your change, the languages checked and anything left to verify.

## Browser checks

- Test a narrow phone and a wide desktop. Switch to Arabic and inspect text alignment, clipping and button order.
- Filter to tools and search for “contrast”. Clear the query and verify both tools appear.
- Bookmark a resource, reload, then remove it from the saved view.
- Open a guide, tick a step, close and reopen. Reset the list and check the total.
- Customize the film poster. Check the saved PNG dimensions and Arabic lettering.
- Add a shot containing a comma and double quotes. Export to CSV and confirm it stays in one cell.
- Edit all five storyboard scenes. Confirm the exported text includes the edits in time order.
- Verify black on white gives 21:1 and identical colors give 1:1.
- Navigate with Tab, open resources with Enter and close them with Escape.

If reporting a bug, include your browser, device, language, steps, expected result and actual result. Use sample data in screenshots.
