import { useNavigation } from '../navigation';

export function ScreenTwo({ message }: { message: string }) {
  const navigation = useNavigation();

  return (
    <>
      <actionbar title="Screen Two" />
      <gridlayout rows="*,auto,auto,*,auto,100">
        <label row="1" className="text-3xl text-center">
          You're viewing screen two!
        </label>
        <label row="2" className="text-3xl text-center my-5">
          Message: {message}
        </label>
        <button row="4" className="rounded-full text-2xl p-5" width="300" onTap={() => navigation.goBack()}>
          Go back
        </button>
      </gridlayout>
    </>
  );
}
