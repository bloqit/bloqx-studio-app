# Set up GitHub, step by step

For Gilad. No developer background needed. About 30 minutes.

## 1. Create the repo
1. On github.com open the Bloq.it organisation. Press **New repository**.
2. Name: `bloqx-app`. Visibility: **Private**. Do not add a README.
3. Unzip this package. Upload everything in it (drag the files into the empty repo page), or let Claude Code do step 3 below.

## 2. Add the people
Settings > Collaborators and teams. Add your team with **Write**. Add André and Marta.

## 3. Open it in Claude Code
1. Open Claude Code and connect it to GitHub with your account.
2. Choose the `bloqx-app` repo.
3. First message: `Read CLAUDE.md and docs/BACKLOG.md. Then do backlog item 1.`
Claude Code reads the context files and continues where the chat stopped.

## 4. Connect Marta's design system
The design system lives in `bloqit/BLOQ.X-Brand-Design-System`. Claude Code needs access to that repo too.
Ask Claude Code: `Add bloqit/BLOQ.X-Brand-Design-System as a git submodule in design-system/ and replace the hand-copied tokens in the app with it.`
A submodule means the app always points at Marta's real files. When she updates, one command pulls the update.

## 5. Protect the main branch
Settings > Branches > Add rule for `main`:
- Require a pull request before merging.
- Require status checks to pass: choose **CI / test**.
Now nothing reaches `main` unless the test is green.

## 6. What is already in the package
| File | What it does |
|---|---|
| `.github/workflows/ci.yml` | Runs the full phone test on every pull request |
| `.github/workflows/deploy-pages.yml` | Publishes the app to GitHub Pages, only when started by hand |
| `.github/dependabot.yml` | Weekly updates for libraries and actions |
| `.github/pull_request_template.md` | Checklist for every change, with the ticket link |
| `.github/ISSUE_TEMPLATE/` | Bug and feature forms |
| `.github/CODEOWNERS` | Who must review. Fill in the usernames |

## 7. Put the app online for the team
The app is static files in `app/`. It needs HTTPS to install on a phone.

| Option | Who can open it | Note |
|---|---|---|
| GitHub Pages | Anyone with the link, unless Bloq.it has GitHub Enterprise Cloud | Private Pages is an Enterprise Cloud feature |
| A host with a sign-in wall | Only the people you list | Ask SW engineering which one Bloq.it uses |

Do not publish shop photos or client data on a public link. The sign-in screen in the app is a demo and protects nothing.
Ask Higino's or Marco's team one question: "Where can I host a small static web app behind company sign-in for about ten people?"

## 8. The daily loop
1. Tell Claude Code what you want. It makes a branch and a pull request.
2. CI runs the test. Green means it still works.
3. You look at the preview, then merge.
4. The host publishes the new version. Phones get it the next time the app opens.
