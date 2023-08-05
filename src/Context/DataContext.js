import { createContext, useState, useEffect } from "react";


const DataContext = createContext({});

export const DataProvider = ({ children }) => {
  return (
    <DataContext.Provider valut={{}}>
      {children}
    </DataContext.Provider>
  )
}

export default DataContext;