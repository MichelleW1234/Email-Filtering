import { useState } from 'react';
import './CSVUpload.css';
import { useCleanedList } from '../../providers/CleanedList/UseCleanedList';

function CSVUpload({setUpload}) {

  const {setCleanedList} = useCleanedList();

  const [filtered, setFiltered] = useState([]);
  const [filterer, setFilterer] = useState([]);
  const [error, setError] = useState("");


  const handleFile  = async (event, type) => {

    const file = event.target.files[0];

    if (!file){

      setError("File upload failed. Please try again.");

      return;

    } else {

        const text = await file.text();

        const rows = text.split("\n").map(row => row.split(","));

        if (type === 0){

            setFiltered(rows);

        } else {

            setFilterer(rows);

        }

    }

  }


  const filter = () => {

    const filteredArray = filtered.filter(
                                item => !filterer.some(
                                    other => item.length === other.length &&
                                            item.every((value, index) => value === other[index])
                                )
                            );
    const filteredDict = Object.fromEntries(filteredArray.map((item, index) => [index, item]));

    setCleanedList(filteredDict);
    setUpload(false);

  }

  return (
    <div className="screenFloatingFlag">

      <div className='filteringContainer'>
        <div className='filteringListContainer'>
          <h1>Unfiltered List:</h1>
          <label>
            <h2>Accepts CSV files:</h2>
            <input
                className='fileUploader'
                type="file"
                accept=".csv"
                onChange={event => handleFile(event, 0)}
            />
          </label>
        </div>

        <div className='filteringListContainer'>
          <h1>List to Filter With:</h1>
          <label>
            <h2>Accepts CSV files:</h2>
            <input
              className='fileUploader'
              type="file"
              accept=".csv"
              onChange={event => handleFile(event, 1)}
            />
          </label>
        </div>
      </div>

      <p>{error}</p>

      <div className='buttonRowFloating'>
        <button className = "buttonFloatingActive" onClick = {() => setUpload(false)}>Quit</button>

        {filtered.length > 0 && filterer.length > 0 ? (

          <button className = "buttonFloatingActive" onClick = {() => filter()}>Start Filtering</button>

        ) : (

          <button className = "buttonFloatingInactive">Start Filtering</button>

        )}

      </div>
    </div>
  )
}

export default CSVUpload
