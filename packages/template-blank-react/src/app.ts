import { Application } from '@nativescript/core';
import { startReactApp } from '@nativescript-community/react';
import { MainStack } from './components/MainStack';

// In NativeScript, the app.ts file is the entry point to your application. You
// can use this file to perform app-level initialization, but the primary
// purpose of the file is to pass control to the app’s first module.

startReactApp({ Application, root: MainStack });

// Do not place any code after the application has been started as it will not
// be executed on iOS.
