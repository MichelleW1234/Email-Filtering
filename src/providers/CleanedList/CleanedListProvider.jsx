import { useState, useEffect, useRef, useCallback } from "react";

import { CleanedList_Context } from "./CleanedListContext.jsx";


export function CleanedListProvider ({ children }) {

    const [CleanedList, setCleanedList] = useState(() => {
        try {
            const bound_Sequence_CleanedListStored = JSON.parse(localStorage.getItem("CleanedList"));
            return bound_Sequence_CleanedListStored ? bound_Sequence_CleanedListStored : {};
        } catch {
            return {};
        }
    });


    useEffect(() => {
        localStorage.setItem("CleanedList", JSON.stringify(CleanedList));
    }, [CleanedList]);

    return (
        <CleanedList_Context.Provider value={{ CleanedList, setCleanedList }}>
            {children}
        </CleanedList_Context.Provider>
    );

};