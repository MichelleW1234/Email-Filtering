
import { useContext } from "react";
import { CleanedList_Context } from "./CleanedListContext.jsx";

export function useCleanedList() {
    return useContext(CleanedList_Context);
}