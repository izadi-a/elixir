"use client";

import React, {
  createContext,
  useState,
  ReactNode,
  Dispatch,
  SetStateAction,
} from "react";

// Define types for the context
interface BasketContextType {
  isBasketOpen: boolean;
  // items: { name: string; count: string }[];
  total: number;
  incrementTotal: Dispatch<SetStateAction<number>>;
  decrementTotal: Dispatch<SetStateAction<number>>;
  item: string;
  setItem: Dispatch<SetStateAction<string>>;
  setIsBasketOpen: Dispatch<SetStateAction<boolean>>;
}

// Create context with type or null
export const BasketFormContext = createContext<BasketContextType | null>(null);

// Define the provider props type
interface BasketProviderProps {
  children: ReactNode;
}

// Create a provider component
export const BasketProvider: React.FC<BasketProviderProps> = ({ children }) => {
  const [isBasketOpen, setIsBasketOpen] = useState<boolean>(false);
  const [item, setItem] = useState<string>("");
  const [total, setTotal] = useState<number>(0);
  const incrementTotal = () => setTotal(total + 1);
  const decrementTotal = () => {
    if (total > 0) setTotal(total - 1);
  };
  // const items<{ name: string; count: string }[]> = { name: "test"; count: 1 }[];

  return (
    <BasketFormContext.Provider
      value={{
        isBasketOpen,
        item,
        total,
        setItem,
        setIsBasketOpen,
        incrementTotal,
        decrementTotal,
      }}
    >
      {children}
    </BasketFormContext.Provider>
  );
};

export default BasketFormContext;
