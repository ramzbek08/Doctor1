import React, { useEffect, useState } from "react";
import "../style/Navbat.css";

const API = "http://localhost:5000/api"; // backend url

const Navbat = () => {
  const [queue, setQueue] = useState([]);
  const [current, setCurrent] = useState(null);


  const getQueue = async () => {
    const res = await fetch(`${API}/queue`);
    const data = await res.json();
    setQueue(data.queue);
    setCurrent(data.current);
  };

  useEffect(() => {
    getQueue();
  }, []);

  
  const nextPatient = async () => {
    await fetch(`${API}/next`, { method: "POST" });
    getQueue();
  };


  const finishPatient = async () => {
    await fetch(`${API}/finish`, { method: "POST" });
    getQueue();
  };

  return (
    <div className="container">
      <h2 className="title">🩺 Doctor Panel</h2>

      <div className="card current">
        <h3>Hozirgi bemor</h3>
        {current ? (
          <>
            <p className="name">{current.name}</p>
            <button className="btn finish" onClick={finishPatient}>
              Tugatish
            </button>
          </>
        ) : (
          <p className="empty">Bemor yo‘q</p>
        )}
      </div>

      <button className="btn next" onClick={nextPatient}>
        ➡ Keyingi chaqirish
      </button>

      <div className="card">
        <h3>Navbat ({queue.length})</h3>

        {queue.length === 0 ? (
          <p className="empty">Navbat bo‘sh</p>
        ) : (
          queue.map((item, i) => (
            <div key={item.id} className="queueItem">
              <span>{i + 1}. {item.name}</span>
              <span className="phone">{item.phone}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Navbat;