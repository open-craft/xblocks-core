# Flashcards XBlock frontend

Flashcards student and Studio editor UIs built using React and Paragon components.

- The React app is bundled using Vite in library mode into student and Studio
  entrypoints executed by the XBlock JS runtime with the required data.
- It uses the `@opencraft/xblock-react-utils` library to create construct a shadow
  DOM and provide theming support for the XBlock using MFE theme URLs. It also
  provides isolation of CSS styles to prevent clashing with LMS/CMS' stylesheets.
- The i18n support is added by generating translation files that plug into existing
  Django translation workflows.

## Development

This repository uses NPM workspaces to organize multiple NPM packages and it auto
detect this directory as one of the workspaces.

### Workflow

- Install and start the build in watch mode to regenerate the bundles in `../public/`
  on every change.
  ```sh
  npm install
  npm run build:watch

  ```
- Refresh the browser with cache-disabled to test the changes.
- Once changes are in place, verify the quality with:
  ```sh
  npm test
  npm run lint
  npm run format
  ```
- If any changes were made to translatable messages, run `npm run i18n_extract` and commit the
  result. A CI test fails when the extracted file is out of date.

**NOTE:** On this Ulmo backport branch, the built bundles in `../public/` are intentionally tracked in git so the package can be installed directly from a Git URL. Make sure to run `npm run build` and commit any updated files in `../public/`.

## Translations

The frontend uses react-intl for its UI messages.
But, there is no supported way for exposing these messages for translation as
the Open edX translation pipeline for XBlocks only extracts `gettext` calls from
Python and JavaScript files.

In order to make the React strings available for translation:

1. `npm run i18n_extract` extracts the messages with formatjs, and writes each
   one as a `gettext("<defaultMessage>")` call in `i18n/messages.js`, with its
   `description` as a translator comment. _That file is never run or bundled._
2. The repository's `make extract_translations` extracts the strings from
   `i18n/messages.js` like any other JavaScript file, into the block's
   `django.po`, which is translated with the rest of the block's strings.
3. The platform compiles the translations into a JavaScript catalog, which the
   XBlock adds to the page as `window.XBlockFlashcardsI18N`.
4. `src/i18n.ts` translates each message by looking up its `defaultMessage` in
   that catalog, and passes the result to react-intl's `IntlProvider`.

**NOTE:** Register any new message files in `src/allMessages.ts` so they are
included in runtime translations.
