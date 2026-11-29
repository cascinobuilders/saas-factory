# Stage 6: Kill or keep (weekly, Monday)

1. Run `npm run verdicts`.
2. `keep`: note it in `data/decisions/`. Suggest one improvement as an issue if the data points to one.
3. `iterate`: open an issue with one concrete change to try (pricing, landing copy, a missing feature),
   bump `iterations` in the next ledger row, and route it through Build.
4. `kill` with `needsApproval: false`: archive it. Turn off signups, remove the live price,
   take down the subdomain, set idea `status: killed`, record in `data/decisions/`.
5. `kill` with `needsApproval: true`: open an issue labeled `needs-taylor` with the numbers and a
   customer email draft, and list it in the weekly summary. Do nothing else until Taylor approves.
6. Update the results dashboard (see `README.md`, "Dashboard") with this week's numbers.
7. Write a weekly summary issue: products live, MRR, spend, what was built, launched and killed,
   top ideas in the queue, and at the very top, anything waiting on Taylor (ideally nothing).
   Append the week's lessons to `memory/learnings.md`.
