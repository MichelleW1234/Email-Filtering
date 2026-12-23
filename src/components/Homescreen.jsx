import { useState } from 'react';

import CSVUpload from './FlagComponents/CSVUpload.jsx';

import { useCleanedList } from "../providers/CleanedList/UseCleanedList.jsx";

import list from "../assets/images/clipboard.png";

import './Homescreen.css';


function Homescreen() {

    const {CleanedList, setCleanedList} = useCleanedList();

    const [upload, setUpload] = useState(false);
    const [checkedItems, setCheckedItems] = useState([]);


    const check = (key) => {

        if (!checkedItems.includes(key)){

            setCheckedItems(prev => [...prev, key]);

        } else {

            setCheckedItems(prev => prev.filter(item => item !== key));

        }

    }


    const removeElements = () => {

        setCleanedList(prev =>
            Object.fromEntries(
                Object.entries(prev).filter(([key]) => !checkedItems.includes(key))
            )
        );

        setCheckedItems([]);

    }


    const downloadFile = (dict) => {

        const content = Object.values(dict).map(item => item.join(",")).join("\n");

        const blob = new Blob([content], { type: "text/csv;charset=utf-8;" });

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");
        link.href = url;
        link.download = "email-list.csv";

        link.click();

        URL.revokeObjectURL(url);

    };



  return (
    <>
        {upload &&

            <CSVUpload
                setUpload = {setUpload}
            />

        }

        <div className="screen">

            <div className='buttonRowHome'>
                <button className = "buttonActive" onClick = {() => setUpload(true)}>Upload Files to Filter</button>
            </div>

            {Object.entries(CleanedList).length === 0 ? (

                <div className = "emptyCheckList">
                    <h1>
                        Your filtered list will appear here...
                    </h1>
                    <img src = {list}/>
                </div>

            ) : (

                <div className = "checkList">
                    {Object.entries(CleanedList).map(([key, item]) => (
                        <label key={key} className  = "checkListItem">
                            <input
                                checked = {checkedItems.includes(key)}
                                type = "checkbox"
                                onChange = {() => check(key)}
                            >
                            </input>
                            {CleanedList[key].map((innerItem, innerIndex) => (
                                <h2 key = {innerIndex}>{innerItem}</h2>
                            ))}
                        </label>
                    ))}
                </div>

            )}
            
            {Object.entries(CleanedList).length > 0 ? (

                <div className="buttonRowHome">

                    {checkedItems.length > 0 ? (

                        <button className = "buttonActive" onClick = {() => removeElements()}>Remove Checked Items</button>

                    ) : (

                        <button className = "buttonInactive">Remove Checked Items</button>

                    )}

                    <button className = "buttonActive" onClick ={() => downloadFile(CleanedList)}> Download Filtered .CSV </button>
                    <button className = "buttonActive" onClick = {() => setCleanedList({})}> Clear List </button>
                </div>

            ) : (

                <div className="buttonRowHome">
                    <button className = "buttonInactive">Remove Checked Items</button>
                    <button className = "buttonInactive"> Download Filtered .CSV</button>
                    <button className = "buttonInactive"> Clear List </button>
                </div>

            )}
            
        </div>
    </>
  )
}

export default Homescreen
