# Known issues and open risks

| ID | State | Issue / risk | Revisit condition |
|---|---|---|---|
| PWP-I001 | Open | Remote repository, visibility and hosting destination are undecided. | User selects the destination and public/private posture. |
| PWP-I002 | Partially resolved | A schema and claim-bearing review projection exist, but no approved public projection exists. | Owner reviews the rendered content and approves or corrects the bounded projection. |
| PWP-I003 | Open | Astro, GitHub Pages, Actions, domain, Cloudflare and analytics assumptions are discussion-era proposals. | Revalidate against current authoritative documentation and requirements. |
| PWP-I004 | Open | No first-release claim allowlist or publication approval exists. | Owner approves a bounded projection. |
| PWP-I005 | Open | Material-change threshold is qualitative only. | Define endpoint-specific triggers and review cadence. |
| PWP-I006 | Partially resolved | Local implementation and quality evidence exist; deployment and rollback evidence do not. | Hosting gate creates and verifies release controls. |
| PWP-I007 | Mitigated | The machine-wide Node 22.19.0 runtime is below Astro 7.5.2's Node 22.23.4 minimum. | Project-local Node 22.23.4 is pinned for development; hosting/CI must explicitly provide a supported runtime before this issue can close. |
| PWP-I008 | Open | Lighthouse results are local synthetic measurements with review content and no production media. | Repeat on the selected host with approved content, images and representative network/device profiles. |
| PWP-I009 | Resolved locally | Professional email, GitHub, LinkedIn and approved public-project links are active; placeholder links are rejected by the build. | Reopen if the owner changes a destination or production link checking finds a failure. |
| PWP-I010 | Open | Preferred public name order, exact HR title wording, degree/campus wording and credential URLs remain owner-confirmation items. | Resolve during content review; omission is acceptable if exact wording is unavailable. |
| PWP-I011 | Open | The supplied resume is outdated and must not be offered as the website download. | Resume-builder downstream produces and owner approves a replacement artifact. |

