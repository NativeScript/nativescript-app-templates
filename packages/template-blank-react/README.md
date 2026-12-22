# React NativeScript Blank Template

App templates help you jump start your native cross-platform apps with built-in UI elements and best practices. Save time writing boilerplate code over and over again when you create new apps.

## Quick Start from NPM package
Execute the following command to create an app from this template:

```
ns create my-blank-react --react

cd my-blank-react
npm install

ns preview
# or
ns run android
# or
ns run ios
```

> Note: This command will create a new NativeScript app that uses the latest version of this template published to [npm](https://www.npmjs.com/package/@nativescript/template-blank-react).


**NB:** Please, keep in mind that the main branch may refer to dependencies that are not on NPM yet!

## Walkthrough

Having created an app from this template, here's an introduction to how it works:

### Architecture

- `src/app.ts`: The app entrypoint. It starts the app with `startReactApp` from [`@nativescript-community/react`](https://github.com/nativescript-community/react), rendering the MainStack component as the root component.
- `src/components/MainStack.tsx`: The root component, a stack navigator showing ScreenOne first.
- `src/components/ScreenOne.tsx`, `src/components/ScreenTwo.tsx`: A couple of screens to navigate between. ScreenOne passes ScreenTwo its `message` as a prop.
- `src/navigation.tsx`: A small stack navigator on a native `<frame>`. `useNavigation().navigate(<Screen />)` pushes a screen onto its own `<page>`; `goBack()` pops it.

### The basics

`@nativescript-community/react` renders React 19 through [DOMiNATIVE](https://github.com/SudoMaker/DOMiNATIVE), so every NativeScript view is a lowercase JSX element: `<gridlayout>`, `<label>`, `<button>`, `<actionbar>` and so on. Props set the view's properties (`text`, `row`, `className`, `style`), and `on<Event>` props listen to its native events (`onTap`, `onLoaded`, `onTextChange`).

`tsconfig.json` sets `"jsxImportSource": "@nativescript-community/react"`, which types those elements and their props from `@nativescript/core`.

React libraries without a dependency on `react-dom` (like Redux or Zustand) should work just fine as long as the `react` version is compatible.

## Get Help
The NativeScript framework has a vibrant community that can help when you run into problems.

Try [joining the NativeScript community Discord](https://nativescript.org/discord). The Discord `#react` channel is a great place to get help troubleshooting problems, as well as connect with other NativeScript developers.

If you have found an issue with this template, please report the problem in this repository's [Issues page](https://github.com/NativeScript/nativescript-app-templates/issues).

## Contributing

We love PRs, and accept them gladly. Feel free to propose changes and new ideas. We will review and discuss, so that they can be accepted and better integrated.
