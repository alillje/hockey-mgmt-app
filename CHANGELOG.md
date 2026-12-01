# Changelog

## Unreleased

- Offer remembered sign-in on personal browsers with a 30-day inactivity window and a 90-day maximum.

- Run independent pass exchanges with separate players and pucks in the same animation step.

- Time passes between moving and stationary players and let a skater exchange pucks at multiple stations along one route.

- Add animation duration presets, accept custom times from 0.1 to 10 seconds, and show a rink placeholder while the animation editor loads.

- Give the public homepage a search title and description that explain what coaches can do with IceWork.

- Replace About with a public drill editor for drawing and animating a drill. Saving and exporting require a registered account.

- Slow normal animation playback by 15% so passes and skating are easier to follow.

- Snap passes from stationary players to a skating route in the same animation step and time the puck to meet the receiver. Passes drawn away from routes can still go into open ice.

- Keep the same puck with the receiver across animation steps and reuse it for the next pass or shot.

- Draw drills on full ice or half ice with the red line at the top. Confirm before switching a rink with an existing drawing or animation. Saved views, practice previews, PDFs and GIFs use the drill's rink size. Use styled confirmations for rink switches, unsaved changes, deletions, workspace switches and member removal.

- Add a Hide all arrows and lines option for the animation viewer, editor preview and GIF export. Enlarge the puck and thicken visible lines slightly during playback.

- Smooth skating speed changes between passes and explain when to use Pass between skaters. Hold Shift and drag to move items without switching tools.

- Help skaters finish together after a pass by slowing skaters with time to spare. Add a hint for drawing a pass and slightly shrink the cone toolbar icon.

- Group the animation step and passing controls beside Undo and Redo, and show which step the next drawn route will start in.

- Label animation timing by step, distinguish static pass arrows from passes between skaters, and keep the release point after a missed catch.

- Move drawing actions beneath the tool icons and rotate goals in 45° steps.

- Simplify animation labels and help, show goals while drawing passes, and add speed choices for each pass. Grouped passes start slower and replace the separate skating pass tool.

- Surface grouping and passing beside the animation rink, show exchange arrows on saved drills and PDFs, and preserve skating pace after a late catch.

- Keep the drawn catch point on the receiver’s route and infer the first passer from the route where the drag starts.

- Scale a skating exchange when its parent duration changes, preserving the release and catch points.

- Let coaches draw puck exchanges between the routes of grouped skaters. Keep drawn skating strokes when the rink loses pointer capture.

- Group animation moves that start together while keeping individual durations and preventing shared player or puck conflicts.

- Highlight View animation next to Export to PDF, move Export GIF into the dialog header and remove the fullscreen control.

- Raise the animation limit to 30 seconds and 24 actions, and highlight the collapsed Animation control in the drill editor.

- Add free-text labels (up to 60 characters) and numbered rink markers (0–9); enlarge cone, player/coach, small tire, long-block and line-tool icons for easier selection.
- Add a long, slim rectangular block to the rink equipment tools.

- Draw optional drill animations by selecting labeled markers on the editing rink. Passes and shots default to 0.5 seconds. Preview sits above the collapsed adjustment panel. Play animations on demand and generate GIFs locally.
- Keep the selected animation movement when switching players. Pass, Shot and Skate with puck use a puck at the skater’s feet or create one when the route is drawn. Keep Preview open by default and expose Undo/Redo beside animation drawing.
- Draw goals with a straight front, rounded back, slim supports and fine netting.
- Rename reusable drill notes to "Drill notes" in editors, saved views and PDFs.
- Align standalone drill PDFs and practice detail pages with consistent titles, plain metadata and compact note sections.
- Improve practice PDF overviews with a timing summary, clear block headings, aligned time ranges, indented drill names and notes, and subtle separators between blocks, without tinted boxes or bold accent bars.
- Style block duration inputs with rounded borders, clear numeric text, an integrated unit label and teal focus feedback.
- Restore a visible button for editing reusable drills and give the parallel-drill option a compact styled checkbox with clearer spacing.
- Add practice blocks: group drills running simultaneously under one duration, reorder blocks together, and preserve shared timing in saved views, copies and PDF exports. Existing practices remain sequential through an additive migration.
- Fix practice duration editing so the field can be cleared while typing; allow zero-minute blocks.
- Recover from interrupted session refreshes: release owned reservations on failure, persist token rotation after browser disconnection, load the page independently of refresh and retry only temporary authentication-wait responses with bounded backoff.
- Document the current system architecture with public-facing runtime, backend dependency, release and local development diagrams, omitting storage locations, schema identifiers and operational recovery details.
- Refresh the public About IceWork page with the current rink illustration and descriptions of drill organisation, practice plans and independent club copies.
- Make cones slightly smaller with a narrower silhouette.
- Bring pucks within the pile 25% closer together without changing puck size.
- Shrink individual pucks and each puck in a pile by 30%, preserving the pile arrangement.
- Make player and coach markers 15% smaller, including their labels.
- Reduce regular tire dimensions by 15%, keeping small tires half the size of regular tires.
- Use a lighter 1.6-unit stroke across the editor, drawing tool icons, previews and PDF exports.
- Allow all line tools and boxes to reach the boards by removing the equipment margin from drawing gestures.
- Follow the rounded boards when drawing and clip line strokes, arrowheads and box corners to the ice in the editor, previews and PDFs.

- Place Default team first on Account, with the organisations/teams button inside that section, followed by Your name.

- Paginate drill and practice searches on the server with 20 lightweight results per page, exact scoped folder counts, URL-based page/filter state, and stable ordering.
- Load full content and practice drill references only when needed for views, editing and PDF export; remove full-library startup reads.
- Keep a paginated dropdown for adding saved drills to practices, without separate search or refresh controls. Refresh automatically on opening/focus while preserving draft notes, ordering, repeated drills, and workspace restrictions.

- Open Home after successful code sign-in while preserving the URL for restored sessions.
- Cache scoped member lists for 3 minutes and reference catalogs for 10 minutes in browser memory, clearing cached reads after writes or session/access changes.
- Refresh available drills inside the practice editor so drills created by another coach can be added without reloading or losing the practice draft.

- Add a Coach equipment preset marked C and darken goal frames consistently across the editor, previews, and PDFs.

- Return signed-in users to required profile setup when the server reports missing first/last names, including when a profile is removed during an existing session. Preserve retry handling for genuine profile-load failures.

- Make Full line, Dotted line and Dashed line snap straight while drawing, and add a Box tool with whole-shape selection, movement, undo, saving and PDF rendering.
- Remove the goal rotation slider and keep the rotation button.

- Move the blue lines closer to centre ice, make the solid centre line as wide as the blue lines, and add neutral-zone faceoff spots and end-zone faceoff markings across rink views and PDF exports.
- Render equipment and route toolbar icons using the same shapes as the drill drawing, with compact line previews. New drawing lines and their tool icons use black with thinner strokes.
- Shorten shot rails slightly at the tip so they finish inside the arrowhead.
- Use longer, gently curved strokes for backward skating and reduce the rink space behind each goal line. Make goals slightly shallower while preserving their mouth width.

- Require first and last names after sign-in and allow users to edit their application profile under Account.
- Display names in administrator member lists, add private team rosters with names and roles, and show each member's organisations and team roles as a vertical list on the Organisations page.
- Add private profile storage and enforce completion and directory scope on the backend; preserve authentication and existing memberships.
- Correct SQLite unique-name upgrade startup by sorting timestamps in memory and including the transaction extension import.

- Replace the welcome tagline with a focused description of drills and practice plans. Require unique drill/practice names within each team or club library; copies receive a ` - Copy` suffix with numbering when needed. Existing duplicate names are preserved as separate content and renamed deterministically during database upgrade.
- Remove U19 from the age-group catalog while retaining existing saved U19 selections as editable previous values.
- Treat **Hockey School** as an age group rather than a drill/practice category, migrating saved selections without losing other metadata.

- Match the account logout button width to the Save default team button.

- Let organisation/platform administrators add existing Supabase users to an organisation or team by email, with exact case-insensitive lookup, clear missing-user/setup errors, and preserved role/duplicate-access protections.

- Enforce a same-origin Content Security Policy that blocks inline scripts, event handlers, eval, external scripts and framing while preserving rink rendering and PDF export.
- Add published-app browser checks for stored XSS payloads, script blocking and normal coaching/sign-in workflows, and verify security headers in CI.

- Add an SVG favicon matching the IceWork teal brand mark on a navy background.

- Move Supabase sign-in, refresh and logout to .NET with persistent encrypted server sessions and opaque HttpOnly cookies; remove browser token storage and the Supabase frontend SDK.
- Require antiforgery tokens on state-changing API calls, including sign-in/logout, and add server-side request limits.
- Add an additive PostgreSQL session migration, SQLite upgrade, persistent App Service key-ring settings, and an OTP-only sign-in flow; remove magic-link UI and backend token-hash verification.

- Support email sign-in codes, with code verification, resend cooldown, and retry/error handling. Requires the Supabase Magic Link email template to include the code.

- Add an About button beside the sign-in flow, with a public rink preview, feature overview, and administrator contact guidance.

- Split the .NET backend into Domain, Application, Infrastructure, and API projects with explicit dependency boundaries and focused test projects.

## 0.3.0 — Unreleased

### Added

- Add saved drill/practice view pages with top PDF export and authorised Edit/Create copy actions. Choose an authorised team or club destination before copying, preserve complete independent plan/drill copies, and open the new copy’s view automatically.

- Add backwards-skating routes with alternating angled marks, shot routes with separated parallel rails and one extended arrowhead, and plain full/dotted/dashed lines without arrowheads across editor, previews, and PDF export.

- Add **Battling** as a fixed drill/practice category for puck battles and close-contact skills.

- Add a database-backed age-group catalog and fixed dropdowns for teams, drills, and practices (U8–U16, U18, U19, U20, Senior), with server validation and preservation of prior metadata.

- Organisation/team selection, server-checked memberships, team-owned libraries, and a filtered club library with ownership/visibility indicators and read-only use.
- Explicit, atomic sharing of practice plans and their required private drills, independent team copies, individual practice-drill copy/replacement, and safe dependency blockers for unsharing/deletion.
- Organisation-admin content/team/member management, optional age-group metadata, a preserved legacy workspace, and an explicit hosted administrator adoption setting.
- Additive SQLite ownership upgrades and a separate reviewed PostgreSQL migration; no automatic hosted schema changes or content seeding.

- Document the production custom apex-domain setup with Cloudflare DNS, Azure App Service managed SNI SSL, Bicep `AllowedHosts` configuration, and Supabase callback URLs using placeholders instead of live DNS or verification values.
- Add the public production-project Supabase CA and separate, manually triggered infrastructure and application workflows for a temporary evaluation environment named `prod`.
- Document production GitHub variables, Azure identity, Supabase connection, and launch prerequisites.
- Add optional local Supabase email magic-link sign-in and logout, with signed-in email in the header and bearer-token protection for content APIs. Keep the unauthenticated POC available in Development; staging remains gated.
- Prepare environment-specific Supabase Auth settings in Bicep from GitHub variables. The owner approved a shared staging workspace for any user with a valid session from the configured Supabase project; no staging resources are applied by this change.
- Add a manual staging database initialization workflow for the reviewed CI migration bundle, requiring the Azure web app to remain stopped and private before applying it.
- Plan the remaining staging Auth setup, temporary tester access, and separate production project.
- Scripted staging SQL administrator bootstrap with a custom migration role, read-only database preview, and maintenance releases using a standard EF migration bundle and the existing OIDC deployment identity.
- B1 VNet integration with a SQL service endpoint/subnet rule, merged managed-identity app settings, and temporary migration-runner firewall cleanup with retries, deletion verification, and retained recovery records on failure.

- Explicit SQL Server/Azure SQL configuration, initial EF migration, pinned EF tooling, and review-only idempotent SQL output; preserve local SQLite upgrades.
- Serve published React assets and client routes through ASP.NET Core, preserving API/asset 404 responses.
- Add read-only database readiness and hosted-provider/SPA tests, including a disposable SQL Server CI service.

- Readable GitHub Actions templates for application checks, manual staging infrastructure preview/apply, and gated deployment of a trusted CI artifact.
- Shared Bicep modules with separate staging and future production parameter files; only staging is connected to deployment.
- An Azure OIDC bootstrap and secret-storage guide; no live resources or credentials configured.
- A future teams, authentication, and Azure hosting design document with a staging-only initial rollout and phased checklist; production deferred, no application or infrastructure implementation.
- A puck-pile object, a half-size tire, and a red-player creation preset.

### Fixed

- Run workspace membership changes and their authorization reads inside the PostgreSQL retry strategy, preserving serializable transactions in hosted deployments.

### Changed

- Consolidate deployment operations into Build and test, manual Release application, and manual Deploy infrastructure. Use one environment-aware deployment template; promote the exact successful stage package into prod, record release provenance/results, include database initialization in normal deployment, and validate workflows with pinned actionlint.

- Leave absent drill instructions and practice-entry notes blank, and remove the explanatory boilerplate from practice drill cards.

- Return edited drills and practices to their saved view after saving; center both view pages using the editor’s desktop width and mobile spacing. Copy confirmation opens the new copy’s saved view.

- Default new practice names to today’s local date, require an explicit drill name, and emphasize name fields over creation headings. Keep the selected team while viewing or editing club content and remove the library entry from the team selector, including correct club ownership for drills created inside club practices.

- Open drill/practice editors at the top, use plain notes headings, and extend goal rotation to a visible 360° endpoint.
- Show a static loading placeholder during sign-in, workspace discovery, and content fetches; prevent premature permission/empty states and keep fetch errors separate from missing content.
- Initialise empty content ages consistently so cancelling an untouched nested drill does not show an unsaved-changes prompt.
- Remove team age-group settings, selector suffixes, and automatic age inheritance for new drills/practices. Keep independent content age selections and preserve existing data without a schema migration.
- Restrict organisation creation and administrator appointments to the existing configured platform administrator. Organisation administrators manage all teams in their own organisation and can change/remove regular memberships; protected administrator accounts require platform access.
- Add member/team role editing and removal with confirmation, transactional organisation-wide team-access cleanup, preserved content, and current membership checks for existing sign-in sessions. Users without an organisation see an access message with Account/logout available.

- Smooth route-arrow headings over the final stretch of a gesture to avoid sharp turns from tiny pointer movements.
- Keep newly drawn pass and shot routes straight between their start and end points, regardless of intermediate pointer movement.
- Increase the alternating tilt of backwards-skating marks and label the existing puck-handling route “Skate with puck” in the toolbar.
- Move drill and practice Categories and Age groups below their notes in editable and read-only views.
- Make puck symbols smaller, arrange puck piles as irregular clusters of flat pucks, and enlarge the drill and practice title inputs.

- Remove the account icon border, present organisation management as a button, and inset dropdown arrows with consistent spacing. Align Account sections and place a distinct logout button beneath the email field.

- Use plain Create new drill/practice headings without subtitles and keep copying to the organisation inside the editor rather than search results.

- Combine team/club content in Drills and Practices using persistent source checkboxes and ownership badges; remove separate club-library navigation.
- Add per-user default-team preferences in Account, automatic defaults for a single team, and membership-checked persistence.
- Support multiple content age groups with checkbox/select-all controls and preserve legacy ages in a separate reviewed metadata migration.
- Keep authenticated local workspaces empty after content resets. Back up and clear only the owner's requested local clubs, teams, memberships, drills, practices, and default-team preferences; retain Supabase users and the age catalog.

- Replace visibility-based sharing with explicit independent copies between team workspaces and the organisation library. Complete plan copies include all drills, preserve repeated-reference mappings and entry metadata, and commit atomically.
- Restrict practice references to the exact owning workspace in API validation and database guards; private team content requires explicit team membership, including for organisation admins.
- Replace sharing toggles with copy confirmations, prevent double submission, and link to new copies. Plan drill pickers contain only local drills.
- Add a deterministic, transactional legacy-data migration: keep team originals private, create library copies of old shared content, repair accessible cross-workspace drill references, and stop on ambiguous private/cross-organisation dependencies without exposing content.

- Use **Available to all teams** for organisation-wide content in the team selector and library.
- Disable Save for unchanged saved drills/practices, retaining creation of new drafts and re-enabling Save after edits.
- Move email/logout into an Account page reached through an accessible account icon; use the logo for Home and place Club library last in the content navigation.
- Adapt phone navigation, workspace selectors, filters, practice fields, and editor actions to narrow screens with larger touch targets.

- Verify the separate `prod` evaluation rollout through GitHub Actions, including PostgreSQL initialization and application/database/Auth smoke checks; keep real email-flow verification pending.
- Delay reading existing App Service settings until the web module completes, allowing infrastructure deployment into an empty environment.
- Replace GitHub staging enablement variables with reviewed public-access Bicep parameters and manually triggered release workflows. Record the owner's approval to use the same shared-workspace evaluation scope in the separate `prod` project, while keeping real production prerequisites open.
- Number the normal CI → staging app release path, label infrastructure and database workflows by when they are needed, and select the current-main CI artifact automatically without a run ID. Keep stage-specific entry points separate from future production configuration.
- Permit the owner's limited staging POC to defer backup/restore while requiring live database readiness and Auth smoke checks in the GitHub Actions deployment pipeline; keep recovery due before production.
- Package Supabase's public staging database CA and select environment-specific certificates automatically for verified PostgreSQL connections in the API and migration bundle, without changing the connection secret.
- Route completed magic-link callbacks through React Router so signing in again after logout returns to Home.
- Exercise the published application in CI with test-only Supabase Auth settings, including an anonymous-content rejection, so the production-mode smoke check can run after hosted Auth became required.
- Restore environment-specific Key Vault (`kv-hockey-stage`, future `kv-hockey-prod`) and Bicep-owned App Service settings. Bicep creates the vault secret from a secure GitHub parameter, grants the app Get access, and sets a versionless reference; migrations still use the GitHub secret directly.
- Read the non-sensitive Supabase project reference from the GitHub stage environment variable when validating the connection target.
- Simplify staging to one Npgsql-formatted standard Supabase project connection secret for runtime and migrations, with verified TLS and no URI conversion. Custom database roles are no longer required for the POC.
- Replace hosted SQL Server with Supabase PostgreSQL through Npgsql; add PostgreSQL migrations and separate application/history schemas while preserving local SQLite.
- Retire Azure SQL, its VNet/service endpoint, unused Key Vault, administrator tool, and bootstrap/firewall scripts. Update CI and manual maintenance releases for Supabase database credentials; auth and public deployment remain deferred.
- Document manual Azure resource retirement and the reduced GitHub/Supabase configuration.
- Fix the infrastructure app-settings circular dependency by reading existing settings in the parent deployment and passing them through a secure module parameter.
- Create and clean up practice browser-test fixtures explicitly so CI works with an empty database after removing example data; allow a separate browser-test database path for fresh-start verification.
- Start new databases without example drills or practices; remove automatic seeding while preserving existing saved content.
- Record successful staging infrastructure rollout and the remaining hosted-application prerequisites.
- Read structured Azure CLI runtime JSON instead of matching an exact TSV line; separate runtime validation from infrastructure preview and report missing runtimes clearly.
- Correct Azure federation instructions to use verified numeric GitHub owner/repository IDs and this repository's immutable OIDC subject.
- Clarify portal setup, client-ID locations, and secret-free Azure OIDC deployment instructions.
- Share one GitHub `stage` environment between manual IaC/app deployment workflows and use one Azure deployment identity through `AZURE_CLIENT_ID`.
- Name the infrastructure folder `iac` and retain explicitly manual infrastructure and application deployments.
- Keep category checkbox URL updates synchronous and update the browser regression test to select the intended Player option.
- Replace single-tag library filters with Categories checkboxes that match any selected category and retain selections through browser navigation.
- Rename the drill and practice editor's Tags label to Categories.
- Remove the heading section above the rink toolbar.
- Enlarge goals with a rounded B-shaped net and limit the rotation slider to the four distinct orientations, 0–270°.
- Make cones smaller and slimmer across rink views.
- Remove the color picker and object label field; use palette player colors and teal for new routes while preserving existing saved diagrams.
- Label both player color options Player and expose a full-circle goal rotation slider with 90° stops.
- Extend goal lines to the boards across editor, practice previews, and PDFs.
- Draw hockey goals with a recognizable frame and net, with rotation snapping to 90° steps.

## 0.2.1 — 2026-10-22

### Changed

- Make drawing a new drill a prominent action within the practice editor, separate from adding a saved drill.
- Show rink previews for the drills included in a practice.
- Restrict tags to the seven fixed catalog options, removing duplicate choices and custom tag creation.
- Upgrade legacy tag values to canonical fixed tags, grouping unsupported labels under Other without resetting saved content.

## 0.2.0 — 2026-10-22

### Added

- Home screen with Create Practice, Create Drill, Practices, and Drills entry points.
- Browser routes, Back navigation, breadcrumbs, and tag folder browsing.
- Multiple suggested or custom tags on drills and practices, with searchable Show all views.
- A create-drill workflow inside the practice editor that retains the practice draft.
- An additive SQLite upgrade that preserves existing drills and practices and backfills their tags.

## 0.1.0 — 2026-10-22

### Added

- Local hockey training POC using .NET 10 controllers, React, TypeScript, and SQLite.
- Interactive full-rink drill editor with equipment, skating/passing/puck-handling routes, labels, object rotation, and undo/redo.
- Searchable drill library with categories, coaching notes, and reusable drill variations.
- Practice plans with ordered drills, durations, and session notes.
- Downloadable drill and practice PDFs with diagrams, notes, and pagination.
- Starter drills and a practice created only for a new database.
- Input validation, persisted local data, and protection against deleting referenced drills.
- Agreed API contract and project development conventions.
- Implementation checklist and configurable hockey development skill.
- Local development scripts and automated API, editor state, PDF, and browser checks.

Authentication, teams, and deployment are deferred until the next review. The initial POC was reviewed locally before publication to the repository.
