import { createContext, useContext, useState } from "react";
import MySnackBar from "../comp/MySnackBar";

export const TostContext = createContext({});

export const TostProvider = ({ children }) => {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");

  function showHideToast(message) {
      setOpen(true);
      setMessage(message);
      setTimeout(() => {
        setOpen(false);
      }, 2000 );
    }
  

  return(
    <TostContext.Provider value={{showHideToast}} >
      <MySnackBar open={open} message={message} />
      {children}
    </TostContext.Provider>
  );
}

export const useToast = () => {
  return useContext(TostContext);
};
