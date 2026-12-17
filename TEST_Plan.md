# Test plan — expected future outcomes

- Character/site: Gigi's
- Planned three titles: index, story and interactive
- Execution status: **Not built / planned**. Actual observations will be recorded in Week 8.
- My one-match query and title/count:  one title is lipstick
- My multiple-match query and titles/count:
- My no-match query: shows 4 titles and products

## Planned form checks

Keep the required outcomes below and add your exact values/wording. A nickname is required; the title query is optional.

| Future action/input                                             | Required expected outcome                                                             | My exact planned input/result detail                                           |
| --------------------------------------------------------------- | ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| Initial interactive page                                        | All three records/count 3, no personalized greeting                                   | planned input to validate the nickname with message                            |
| Submit empty nickname with any query                            | Helpful feedback, greeting cleared, all three/count 3 restored, query search not run  | both buttons work indenpendently                                               |
| Submit spaces-only nickname                                     | Same invalid state; JavaScript trim/validation handles it                             | invalid, does not show greeting message                                       |
| Submit valid nickname surrounded by spaces                      | Trimmed nickname in safe greeting; current query applied                              | two space before and after nickname and still shows the nickname and greeting |
| Valid nickname plus one-match query                             | Exactly my matching title/count 1                                                     | both actions works differently                                                 |
| Valid nickname plus multiple-match query                        | Exactly my matching titles/count                                                      | not working                                                                    |
| Valid nickname plus no-match query after a match                | Old rows removed, count 0, recovery feedback; form remains usable                     | form is usable a with nickname only                                            |
| Valid nickname plus mixed-case/outer-space query                | Same matches as normalized query                                                      | not tested, do not understand                                                  |
| Valid nickname plus empty query after filtering                 | All three restored; new returned array                                                | not tested, do not understand                                                  |
| Valid nickname plus spaces-only query                           | Same all-three state                                                                  | shows all 4 activities                                                         |
| Valid then invalid nickname with a query that otherwise matches | Old greeting cleared, helpful feedback, all three restored, no query search           | empty nickname gives no message, all query restored.                           |
| Nickname `<b>Sky</b>` with a valid query                      | Literal characters in greeting, not interpreted HTML                                  | tested, both form work independentlly.                                         |
| Repeat matching/no-match/empty-query submissions                | Current rows/count only; no stale/duplicate rows; source stays three                  | tested, sources shows 4 titles                                                 |
| Press Enter in form                                             | Same submit behavior as native button, no reload/navigation                           | tested no reaload                                                              |
| Search function called with supplied collection/query           | Explicit loop builds a new result array; no source edits or DOM changes inside search | tested,  no DOM changes                                                       |

## Planned page, keyboard, and layout checks

| Future check                                          | Expected outcome to describe with my design               |
| ----------------------------------------------------- | --------------------------------------------------------- |
| All three pages and shared navigation                 | 3 pages: index, story and interactive                     |
| Images/content credits and alternatives               | only two images, more focus in the interactive. html part |
| Form label association and polite status              | inlcuded, do not understand                               |
| Tab/keyboard/focus                                    | no keyboard traps                                         |
| 320 and 1280 CSS pixels                               | no horizontal scrolling                                   |
| Console through initial/valid/invalid/no-match/repeat | it has one error regarding addevent listeners             |

## Planned invalid-path trace check

How I will verify that an invalid nickname restores all three without calling query search: inspecting the page sin google chrome

This is one shared test plan for the capstone. Do not create another test report, rerun completed Week 6 tests, add a required Clear-button case, or fabricate observed results for preparation credit.

[Back to README](README.md).
