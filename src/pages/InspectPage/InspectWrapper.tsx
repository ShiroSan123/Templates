import InspectPage from './InspectPage';
import App from '@/app/App';

const InspectWrapper: React.FC<{ tags?: string[] }> = () => (
  <InspectPage root={<App />} />
);

export default InspectWrapper;