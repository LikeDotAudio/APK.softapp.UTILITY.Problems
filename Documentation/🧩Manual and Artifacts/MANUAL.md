# Problems user manual

## Purpose
The Problems card shows what is wrong on the bench now. Each program publishes its problem as a
retained record. The card lists the records with cause and fix.

## Before you start
- You need the bench broker to be running.
- Open the page from the portal, so that it can reach the broker.

## Start
1. Open the **Problems** window.
2. Read the status text. It shows the count of active and stale problems.

## Work a problem
1. Read the title, the code and the subject.
2. Read the age line. It shows when the problem started and how often it occurred.
3. Read the cause.
4. Do the fix steps in the order shown.
5. Look for the card to leave the list.

## Clear a stale problem
A stale card means that the sender did not report for longer than its time limit.

CAUTION: Make sure that the problem is gone before you clear it. A cleared record does not repair the fault.

1. Select **Clear** on the stale card.

## The screen
The picture shows the page with no broker. The page does not claim that nothing is wrong.

![Problems card with no broker](../📸Shots/problems-no-bus.png)

| Part | Meaning |
|---|---|
| Active card | The sender reported recently. |
| Stale card (blurred) | The sender is quiet. The problem is not proven fixed. |
| Haze over the list | There is no bus. |

## Troubleshooting
| Problem | Cause | Action |
|---|---|---|
| **NO BUS - not proven** | No broker at the address in the banner | Start the broker. |
| The list shows no cards | No program reports a fault, or no program reports here yet | Check the Log card for lines. |
| A card stays after you fix it | The sender did not publish an empty record | Wait for the card to become stale, then clear it. |

## Limits
- The card shows only problems that programs publish under the shared contract.
- Stale is not fixed.
