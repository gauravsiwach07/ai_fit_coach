
import { useState } from "react";
import { calculateStats } from "../utils/stats";

export default function Home() {
  const [workouts, setWorkouts] = useState([]);
  const [activity, setActivity] = useState("Running");
  const [duration, setDuration] = useState("");
  const [aiMsg, setAiMsg] = useState("");
  const [chat, setChat] = useState([]);
  const [input, setInput] = useState("");

  const addWorkout = () => {
    if (!duration) return;

    const newWorkout = {
      activity,
      duration: Number(duration),
      date: new Date().toLocaleDateString()
    };

    setWorkouts([newWorkout, ...workouts]);
    setDuration("");
  };

  const stats = calculateStats(workouts);

  const getMotivation = async () => {
    const res = await fetch("/api/motivation", {
      method: "POST",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify({ stats })
    });
    const data = await res.json();
    setAiMsg(data.message);
  };

  const sendMessage = async () => {
    if (!input) return;

    const newChat = [...chat, { role: "user", text: input }];
    setChat(newChat);

    const res = await fetch("/api/chat", {
      method: "POST",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify({ message: input })
    });

    const data = await res.json();
    setChat([...newChat, { role: "ai", text: data.reply }]);
    setInput("");
  };

  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>
      <h1>FitCoach AI 🚀</h1>

      <h2>Add Workout</h2>
      <select onChange={(e)=>setActivity(e.target.value)}>
        <option>Running</option>
        <option>Yoga</option>
        <option>Cycling</option>
        <option>Gym</option>
        <option>Swimming</option>
      </select>

      <input value={duration} placeholder="Minutes" onChange={(e)=>setDuration(e.target.value)} />
      <button onClick={addWorkout}>Add</button>

      <h2>Stats</h2>
      <p>Total Minutes: {stats.totalMinutes}</p>
      <p>Most Frequent: {stats.mostFrequent}</p>
      <p>🔥 Streak: {stats.streak} days</p>
      <p>📅 Weekly Workouts: {stats.weekly}</p>

      <button onClick={getMotivation}>Get AI Motivation</button>
      <p>{aiMsg}</p>

      <h2>Chatbot</h2>
      <div style={{border:"1px solid gray", padding:10, height:150, overflowY:"scroll"}}>
        {chat.map((c,i)=>(
          <div key={i}><b>{c.role}:</b> {c.text}</div>
        ))}
      </div>
      <input value={input} onChange={(e)=>setInput(e.target.value)} />
      <button onClick={sendMessage}>Send</button>

      <h2>Workouts</h2>
      {workouts.map((w,i)=>(
        <div key={i}>{w.activity} - {w.duration} mins ({w.date})</div>
      ))}
    </div>
  );
}
