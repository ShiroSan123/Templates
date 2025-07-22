// src/context/SidebarMenuContext.tsx
import React, { createContext, useContext, useReducer, ReactNode } from 'react';

type MenuState = Record<string, boolean>;

type Action =
  | { type: 'TOGGLE'; path: string }
  | { type: 'OPEN'; path: string }
  | { type: 'CLOSE'; path: string }
  | { type: 'RESET' };

const SidebarMenuContext = createContext<{
  openMenus: MenuState;
  dispatch: React.Dispatch<Action>;
}>({ openMenus: {}, dispatch: () => {} });

const reducer = (state: MenuState, action: Action): MenuState => {
  switch (action.type) {
    case 'TOGGLE':
      return { ...state, [action.path]: !state[action.path] };
    case 'OPEN':
      return { ...state, [action.path]: true };
    case 'CLOSE':
      return { ...state, [action.path]: false };
    case 'RESET':
      return {};
    default:
      return state;
  }
};

export const SidebarMenuProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [openMenus, dispatch] = useReducer(reducer, {});
  return (
    <SidebarMenuContext.Provider value={{ openMenus, dispatch }}>
      {children}
    </SidebarMenuContext.Provider>
  );
};

export const useSidebarMenu = () => useContext(SidebarMenuContext);