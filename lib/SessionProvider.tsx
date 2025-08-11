import React, { createContext, useEffect, useMemo, useState } from 'react';
import { supa } from './supabase';
import type { Session } from '@supabase/supabase-js';

type Ctx = { session: Session | null; loading: boolean };
export const SessionContext = createContext<Ctx>({
  session: null,
  loading: true,
});

export const SessionProvider: React.FC<React.PropsWithChildren> = ({
  children,
}) => {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    supa.auth.getSession().then(({ data }) => {
      if (!mounted) return;
      setSession(data.session ?? null);
      setLoading(false);
    });
    const { data: sub } = supa.auth.onAuthStateChange((_e, s) =>
      setSession(s ?? null)
    );
    return () => {
      mounted = false;
      sub.subscription.unsubscribe();
    };
  }, []);

  const value = useMemo(() => ({ session, loading }), [session, loading]);
  return (
    <SessionContext.Provider value={value}>{children}</SessionContext.Provider>
  );
};
