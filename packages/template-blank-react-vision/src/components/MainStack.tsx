import { StackNavigator } from '../navigation';
import { ScreenOne } from './ScreenOne';

/**
 * The main stack navigator for the whole app.
 */
export const MainStack = () => <StackNavigator initialScreen={<ScreenOne />} />;
