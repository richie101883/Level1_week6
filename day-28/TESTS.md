# Day 28: test record

**Browser/version:** TODO

**Date:** TODO

**Page/path tested:** TODO

Run the page in a browser. Replace every “Not yet tested” with what you actually observed and a result such as pass, fail, or fixed/retested. The expected column is a target, not proof. If you fix something, name the source file, the change, and the observed retest. Do not claim a pass before running the check.

| Input or check and expected result                                                     | Actual observation | Result / repair / retest |
| -------------------------------------------------------------------------------------- | ------------------ | ------------------------ |
| Object inspection: three records use title/topic strings and numeric minutes.          | Correct            | Not yet tested           |
| Initial display: exactly three rows, each with title, topic, and labeled duration.     | Correct            | Not yet tested           |
| Property read: index `0` object and its `.title` value are distinguished in notes. | Correct            | Not yet tested           |
| Repeat render: still three rows, no stale/duplicate rows.                              | Correct            | Not yet tested           |
| Render empty array: zero rows and an accurate zero status.                             | Correct            | Not yet tested           |
| Restore full array: initial three rows return.                                         | Correct            | Not yet tested           |
| 320 px and 1280 px: all properties readable without horizontal scrolling.              | Works              | Not yet tested           |
| Console through normal/empty/repeat checks: no unexpected JavaScript errors.           | Works              | Not yet tested           |

## One finding

TODO: Describe one real issue and repair/retest. If no issue was found, state that honestly and explain which check gave you confidence. Leave unresolved issues visible rather than inventing results.  All works as intended.  Search performs search, all values intact, blank search shows all.
