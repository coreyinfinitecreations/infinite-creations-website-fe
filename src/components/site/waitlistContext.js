import { createContext, useContext } from "react";

export const WaitlistContext = createContext({ open: () => {} });
export const useWaitlist = () => useContext(WaitlistContext);
