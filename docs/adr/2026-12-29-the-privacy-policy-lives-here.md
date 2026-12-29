# The privacy policy lives on this site

- **Status:** Accepted
- **Date:** 2026-12-29

## Context

Google Play and Google's sign-in ask for the policy at a public address. The game's website is private, and the players' server, where the policy was going to be (`/api/privacy` in truco-js), isn't set up yet.

## Decision

The policy is a page of this site: `privacidad/` in Spanish and `en/privacy/` in English, with a public contact address.

## Options considered

- **The players' server.** The policy would be beside the code that keeps the data, but there would be no address to give until the server exists, and none whenever it is down.
- **Both.** Two texts that have to say the same, and sooner or later don't.

## Consequences

- The address can go in Google's forms as soon as the site is online. If the site moves to a domain of its own, they have to be changed.
- What is kept about players is decided in truco-js, so a change there needs a pull request here too, with a new date.
- Until truco-js links here and drops its own copy, there are two.
- The page to delete an account stays on the players' server, because it needs Google's sign-in. Until it exists, the policy says to write to us.
