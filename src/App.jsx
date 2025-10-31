import React, {useState, useRef} from "react";
import Path from "./path";

function recipients(x, couples, pastCircles) {
  const names = couples.flat();
  const thisCouple = couples.find(pair => pair.includes(x));
  const namesMinusCouple = names.filter(name => !thisCouple.includes(name));
  const previousRecs = pastCircles.map(year => year[x] || null).filter(Boolean);
  const recs = namesMinusCouple.filter(name => !previousRecs.includes(name));
  return recs;
}

export default function App() {
  const [familyMembers, setFamilyMembers] = useState([]);
  const [couples, setCouples] = useState([]);
  const [pastCircles, setPastCircles] = useState([]);
  const [circle, setCircle] = useState(null);
  const [addingCircle, setAddingCircle] = useState(false);
  const [newCircle, setNewCircle] = useState({});

  // Refs for uncontrolled inputs
  const memberRef = useRef();
  const couple1Ref = useRef();
  const couple2Ref = useRef();

  // Build Rec map
  const buildRec = () => {
    return Object.fromEntries(
      familyMembers.map(name => [name, recipients(name, couples, pastCircles)])
    );
  };

  // Add family member
  const addMember = () => {
    const value = memberRef.current.value.trim();
    if (value && !familyMembers.includes(value)) {
      setFamilyMembers([...familyMembers, value]);
      memberRef.current.value = "";
    }
  };

  // Add couple
  const addCouple = () => {
    const p1 = couple1Ref.current.value.trim();
    const p2 = couple2Ref.current.value.trim();
    if (p1 && p2) {
      setCouples([...couples, [p1, p2]]);
      couple1Ref.current.value = "";
      couple2Ref.current.value = "";
    }
  };

  const savePastCircle = () => {
    if (Object.keys(newCircle).length !== familyMembers.length) {
      return alert("Please select a recipient for everyone.");
    }
    setPastCircles([...pastCircles, newCircle]);
    setNewCircle({});
    setAddingCircle(false);
  };

  // Generate circle
  const generateCircle = () => {
    if (familyMembers.length === 0) return alert("No names added!");
    const Rec = buildRec();
    const start = familyMembers[0];
    const remaining = familyMembers.slice(1);
    const path = Path(start, start, remaining, Rec);
    if (path) setCircle(path);
    else alert("No valid circle could be generated with current constraints.");
  };

  return (
    <div style={{display: "flex", justifyContent:"center", alignItems: "center", height: "100vh", width:"100vw"}}>
    <div style={{ padding: "2rem", fontFamily: "cursive", textAlign: "center" }}>
      <h1>Christmas Circle Generator </h1>

      {/* Family Members */}
      <div>
        <h2>Family Members</h2>
        <input placeholder="Name" ref={memberRef} />
        <button onClick={addMember}>Add</button>
        <p>Current Members: {familyMembers.join(", ")}</p>
      </div>

      {/* Couples */}
      <div>
        <h2>Couples</h2>
        <input placeholder="Person 1" ref={couple1Ref} />
        <input placeholder="Person 2" ref={couple2Ref} />
        <button onClick={addCouple}>Add Couple</button>
        <p>Current Couples: {couples.map(pair => pair.join(" & ")).join(", ")}</p>
      </div>

      {/* Past Circles */}
      <div>
        <h2>Past Circles</h2>

        {!familyMembers.length ? (
          <p>Add family members first!</p>
        ) : (
          <>
            {!addingCircle ? (
              <button onClick={() => setAddingCircle(true)}>Start New Past Circle</button>
            ) : (
              <div style={{ marginTop: "1rem" }}>
                <h3>New Past Circle</h3>
                {familyMembers.map(giver => (
                  <div key={giver} style={{ marginBottom: "0.5rem" }}>
                    <strong>{giver}</strong>{" "}
                    <select
                      value={newCircle[giver] || ""}
                      onChange={e =>
                        setNewCircle({ ...newCircle, [giver]: e.target.value })
                      }
                    >
                      <option value="">Select recipient</option>
                      {familyMembers
                        .filter(n => n !== giver) // can’t give to self
                        .map(name => (
                          <option key={name} value={name}>
                            {name}
                          </option>
                        ))}
                    </select>
                  </div>
                ))}

                <button onClick={savePastCircle}>Save Past Circle</button>
                <button onClick={() => setAddingCircle(false)} style={{ marginLeft: "1rem" }}>
                  Cancel
                </button>
              </div>
            )}
          </>
        )}

        <p style={{ marginTop: "1rem" }}>
          {pastCircles.length} past circle{pastCircles.length !== 1 ? "s" : ""} stored
        </p>
      </div>

      {/* Generate Circle */}
      <div>
        <button onClick={generateCircle} style={{ marginTop: "1rem", padding: "0.5rem 1rem" }}>
          Generate Circle
        </button>
      </div>

      {/* Display Circle */}
      {circle && (
        <div style={{ marginTop: "1rem" }}>
          <h2>Generated Circle</h2>
          <p>{circle.join(" → ")}</p>
        </div>
      )}
    </div>
    </div>
  );
}
