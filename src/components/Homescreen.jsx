import { useState } from 'react';

import CSVUpload from './FlagComponents/CSVUpload.jsx';

import list from "../assets/images/clipboard.png";

import './Homescreen.css';


function Homescreen() {

    const [upload, setUpload] = useState(false);
    const [cleanedFile, setCleanedFile] = useState({});
    const [checkedItems, setCheckedItems] = useState([]);


    const check = (key) => {

        if (!checkedItems.includes(key)){

            setCheckedItems(prev => [...prev, key]);

        } else {

            setCheckedItems(prev => prev.filter(item => item !== key));

        }
        
    }


    const removeElements = () => {

        setCleanedFile(prev =>
            Object.fromEntries(
                Object.entries(prev).filter(([key]) => !checkedItems.includes(key))
            )
        );

        setCheckedItems([]);

    }


    const downloadFile = (array) => {

        const content = array.map(item => item.join(",")).join("\n");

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
                setCleanedFile = {setCleanedFile}
                setUpload = {setUpload}
            />

        }

        <div className="screen">

            <div className='buttonRowHome'>
                <button className = "buttonActive" onClick = {() => setUpload(true)}>Upload Files to Filter</button>
            </div>

            {Object.entries(cleanedFile).length === 0 ? (

                <div className = "emptyCheckList">
                    <h1>
                        Your filtered list will appear here...
                    </h1>
                    <img src = {list}/>
                </div>

            ) : (

                <div className = "checkList">
                    {Object.entries(cleanedFile).map(([key, item]) => (
                        <label key={key} status = {checkedItems.includes(key)} className  = "checkListItem" onClick = {() => check(key)}>
                            <input
                                type = "checkbox"
                            >
                            </input>
                            {cleanedFile[key].map((innerItem, innerIndex) => (
                                <h2>{innerItem}</h2>
                            ))}
                        </label>
                    ))}
                </div>

            )}
            
            {Object.entries(cleanedFile).length > 0 ? (

                <div className="buttonRowHome">

                    {checkedItems.length > 0 ? (

                        <button className = "buttonActive" onClick = {() => removeElements()}>Remove Checked Items</button>

                    ) : (

                        <button className = "buttonInactive">Remove Checked Items</button>

                    )}

                    <button className = "buttonActive" onClick ={() => downloadFile(cleanedFile)}> Download Filtered .CSV </button>
                    <button className = "buttonActive"> Clear List </button>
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
