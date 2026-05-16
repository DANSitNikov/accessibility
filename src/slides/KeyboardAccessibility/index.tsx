import BetterFocusStates from "./BetterFocusStates";
import FocusStates from "./FocusStates";
import FullKeyboardNavigation from "./FullKeyboardNavigation";
import TabOrder from "./TabOrder";

const KeyboardAccessibility = () => {
  return (
    <>
      <FullKeyboardNavigation />
      <FocusStates />
      <BetterFocusStates />
      <TabOrder />
    </>
  );
};

export default KeyboardAccessibility;
