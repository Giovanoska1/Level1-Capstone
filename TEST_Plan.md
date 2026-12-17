# Test plan — expected future outcomes

**Week 7 preparation only. Do not claim actual passes or implement features to complete this document.** Fill exact planned inputs and expected visible results for your three thematic records. Execution, real observations, and any eventual deployment checks belong to Week 8.

- Character/site: Gigi's
- Planned three titles: index, story and interactive
- Execution status: **Not built / planned**. Actual observations will be recorded in Week 8.
- My one-match query and title/count:  one title is lipstick
- My multiple-match query and titles/count:
- My no-match query: shows 4 titles and products

## Planned form checks

Keep the required outcomes below and add your exact values/wording. A nickname is required; the title query is optional.

| Future action/input                                             | Required expected outcome                                                             | My exact planned input/result detail                                         |
| --------------------------------------------------------------- | ------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| Initial interactive page                                        | All three records/count 3, no personalized greeting                                   | planeed input to validate the nickname with message                          |
| Submit empty nickname with any query                            | Helpful feedback, greeting cleared, all three/count 3 restored, query search not run  | both button work indenpendently                                              |
| Submit spaces-only nickname                                     | Same invalid state; JavaScript trim/validation handles it                             | invalid, does nto show greeting message                                      |
| Submit valid nickname surrounded by spaces                      | Trimmed nickname in safe greeting; current query applied                              | two space before and after nicknmae and still shows the nickname and message |
| Valid nickname plus one-match query                             | Exactly my matching title/count 1                                                     | both actions works separetely                                                |
| Valid nickname plus multiple-match query                        | Exactly my matching titles/count                                                      | not working                                                                  |
| Valid nickname plus no-match query after a match                | Old rows removed, count 0, recovery feedback; form remains usable                     | form is usable awith nickname only                                           |
| Valid nickname plus mixed-case/outer-space query                | Same matches as normalized query                                                      | not tested                                                                   |
| Valid nickname plus empty query after filtering                 | All three restored; new returned array                                                | not tested                                                                   |
| Valid nickname plus spaces-only query                           | Same all-three state                                                                  | shows all 4 activities                                                       |
| Valid then invalid nickname with a query that otherwise matches | Old greeting cleared, helpful feedback, all three restored, no query search           | empty nickname gives no message, all query restored.                         |
| Nickname `<b>Sky</b>` with a valid query                      | Literal characters in greeting, not interpreted HTML                                  | tested, both form work independentlly.                                       |
| Repeat matching/no-match/empty-query submissions                | Current rows/count only; no stale/duplicate rows; source stays three                  | tested, sources shows 4 titles                                               |
| Press Enter in form                                             | Same submit behavior as native button, no reload/navigation                           | tested no reaload                                                            |
| Search function called with supplied collection/query           | Explicit loop builds a new result array; no source edits or DOM changes inside search | tested no DOM changes                                                        |

## Planned page, keyboard, and layout checks

| Future check                                          | Expected outcome to describe with my design                                              |
| ----------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| All three pages and shared navigation                 | TODO: home/profile, story/gallery, interactive destinations and return paths             |
| Images/content credits and alternatives               | TODO: meaningful alternatives/captions as appropriate, readable source/character credits |
| Form label association and polite status              | TODO: visible labels match controls; useful feedback/count updates                       |
| Tab/keyboard/focus                                    | TODO: reachable native controls/links, visible focus, no keyboard trap                   |
| 320 and 1280 CSS pixels                               | TODO: readable content/controls without horizontal page overflow                         |
| Console through initial/valid/invalid/no-match/repeat | TODO: no unexpected JavaScript errors                                                    |

## Planned invalid-path trace check

How I will verify that an invalid nickname restores all three without calling query search: TODO

This is one shared test plan for the capstone. Do not create another test report, rerun completed Week 6 tests, add a required Clear-button case, or fabricate observed results for preparation credit.

[Back to README](README.md).
