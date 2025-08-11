import { useContext } from 'react';
import { SessionContext } from '../lib/SessionProvider';
export const useSession = () => useContext(SessionContext);
