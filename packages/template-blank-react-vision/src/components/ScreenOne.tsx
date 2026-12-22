import { Dialogs } from '@nativescript/core';

import { useNavigation } from '../navigation';
import { ScreenTwo } from './ScreenTwo';

export function ScreenOne() {
  const navigation = useNavigation();

  return (
    <>
      <actionbar title="Screen One" />
      <gridlayout rows="*,auto,auto,*,auto,100">
        <label row="1" className="fas text-3xl text-center leading-8" height="40">
          &#xf135; You're viewing screen one!
        </label>
        <button row="2" className="rounded-full text-3xl p-5 my-5" width="300" onTap={() => Dialogs.alert('Tapped!')}>
          Tap me for an alert
        </button>
        <button
          row="4"
          className="rounded-full text-2xl p-5"
          width="300"
          onTap={() => navigation.navigate(<ScreenTwo message="Hello, world!" />)}
        >
          Go to next screen
        </button>
      </gridlayout>
    </>
  );
}
