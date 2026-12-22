import type { NativeScriptStyle } from '@nativescript-community/react';

import { useNavigation } from '../navigation';

export function ScreenTwo({ message }: { message: string }) {
  const navigation = useNavigation();

  return (
    <>
      <actionbar title="Screen Two" />
      <flexboxlayout style={styles.container}>
        <label style={styles.text}>You're viewing screen two!</label>
        <label style={styles.text}>Message: {message}</label>
        <button style={styles.button} onTap={() => navigation.goBack()}>
          Go back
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
    backgroundColor: 'yellow',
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
