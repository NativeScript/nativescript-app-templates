import type { NativeScriptStyle } from '@nativescript-community/react';
import { Dialogs } from '@nativescript/core';

import { useNavigation } from '../navigation';
import { ScreenTwo } from './ScreenTwo';

export function ScreenOne() {
  const navigation = useNavigation();

  return (
    <>
      <actionbar title="Screen One" />
      <flexboxlayout style={styles.container}>
        <label className="fas" style={styles.text}>
          &#xf135; You're viewing screen one!
        </label>
        <button style={styles.button} onTap={() => Dialogs.alert('Tapped!')}>
          Tap me for an alert
        </button>
        <button style={styles.button} onTap={() => navigation.navigate(<ScreenTwo message="Hello, world!" />)}>
          Go to next screen
        </button>
      </flexboxlayout>
    </>
  );
}

const styles = {
  container: {
    height: '100%',
    flexDirection: 'column',
    justifyContent: 'center',
  },
  text: {
    textAlignment: 'center',
    fontSize: 24,
    color: 'black',
  },
  button: {
    fontSize: 24,
    color: '#2e6ddf',
  },
} satisfies Record<string, NativeScriptStyle>;
