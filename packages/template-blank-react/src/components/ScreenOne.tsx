import { Dialogs } from '@nativescript/core';

import { useNavigation } from '../navigation';
import { ScreenTwo } from './ScreenTwo';

export function ScreenOne() {
  const navigation = useNavigation();

  return (
    <>
      <actionbar title="Screen One" />
      <stacklayout className="screen">
        <label className="title">
          <formattedstring>
            <span className="fas" text={'\uf135'} />
            <span text=" You're viewing screen one!" />
          </formattedstring>
        </label>
        <button text="Tap me for an alert" onTap={() => Dialogs.alert('Tapped!')} />
        <button text="Go to next screen" onTap={() => navigation.navigate(<ScreenTwo message="Hello, world!" />)} />
      </stacklayout>
    </>
  );
}
