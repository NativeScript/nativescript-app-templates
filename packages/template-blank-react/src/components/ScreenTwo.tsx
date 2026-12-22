import { useNavigation } from '../navigation';

export function ScreenTwo({ message }: { message: string }) {
  const navigation = useNavigation();

  return (
    <>
      <actionbar title="Screen Two" />
      <stacklayout className="screen">
        <label className="title" text="You're viewing screen two!" />
        <label className="title" text={`Message: ${message}`} />
        <button text="Go back" onTap={() => navigation.goBack()} />
      </stacklayout>
    </>
  );
}
