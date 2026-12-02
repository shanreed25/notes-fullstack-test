import { useEffect, useRef, useState } from "react"

import { BASE_URL } from "../App";

export default function HomePage() {

    const [notes, setNotes] = useState([])

    // uncontrolled form approach (using refs)
    const titleRef = useRef();
    const contentRef = useRef()

    async function getNotes() {
        try {
            const response = await fetch(BASE_URL + '/api/notes', {
                headers: {
                    Authorization: 'Bearer ' + localStorage.getItem("token")
                }
            })

            const data = await response.json()
            
            // check if response was unsuccessful (failed)
            if (!response.ok) {
                // once we throw this error we go directly to the catch 
                throw new Error(data)
            }

            // take our notes data and store it in our state 
            setNotes(data);
        } catch (e) {
            console.log(e);
        }
    }

    useEffect(() => {
        getNotes();
    }, []);

    async function handleSubmit(e) {
        e.preventDefault();

        try {

            const note = {
                title: titleRef.current.value,
                content: contentRef.current.value
            }

            const response = await fetch(BASE_URL + '/api/notes', {
                method: 'POST',
                body: JSON.stringify(note),
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': 'Bearer ' + localStorage.getItem("token")
                }
            })

            const data = await response.json()

            // add our new note to our state
            setNotes([data, ...notes])

        } catch (e) {
            console.log(e)
        }

    }

    return (
        <div>
            <h1>HomePage</h1>
            {/* creating new notes */}
            <form onSubmit={handleSubmit}>
                <label htmlFor="title">Title</label>
                <input type="text" id="title" ref={titleRef} />
                <label htmlFor="content">Content</label>
                <input type="text" id="content" ref={contentRef} />
                <button>Submit</button>
            </form>
            {/* render our list of notes */}
            {notes.map(note => 
                <div key={note._id} className="note">
                    <div>{note.title}</div>
                    <div>{note.content}</div>
                    <div>{new Date(note.createdAt).toLocaleDateString() + " " +  new Date(note.createdAt).toLocaleTimeString()}</div>
                </div>
            )}
        </div>
    )
}














// import { useState, useEffect, useRef } from "react";
// import { BASE_URL } from "../App";

// export default function Homepage({ user }) {
//   const [notes, setNotes] = useState([]);
//   //provide reference to inputs, uncontrolled form approach
//   const titleRef = useRef();
//   const contentRef = useRef();

//   async function getNotes() {
//     try {
//       const response = fetch(`${BASE_URL}/api/notes`, {
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem("token")}`,
//         },
//       });

//       const data = await response.json();

//       if(!response.ok){
//         throw new Error()//this error will be given to the catch
//       }

      

//       setNotes(data);
//     } catch (err) {
//       console.log(err);
//     }
//   }

//   useEffect(() => {
//     getNotes();
//   }, []);

//   async function handleSubmit(e) {
//     e.preventDefault();
//     try {
//       const note = {
//         title: titleRef.current.value,
//         content: contentRef.current.value,
//       };

//       console.log(note);

//       const response = await fetch("http://localhost:3000/api/notes", {
//         method: "POST",
//         body: JSON.stringify(note),
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${localStorage.getItem("token")}`,
//         },
//       });

//       const data = await response.json();
//       //create copy of old notes then add new note
//       setNotes([data, ...notes])
//       console.log(data);
//     } catch (err) {
//       console.log(err);
//     }
//   }

//   return (
//     <div>
//       {/* <h1>Homepage</h1> */}
//       {user.username && <h2>Welcome, {user.username}</h2>}

//       <section>
//         <div>
//           <form onSubmit={handleSubmit}>
//             <label htmlFor="title">Title</label>
//             <input type="text" name="title" ref={titleRef} />

//             <label htmlFor="content">Content</label>
//             <textarea type="text" name="content" ref={contentRef}/>
//             <button>Submit</button>
//           </form>
//         </div>

//         {notes.map((note) => {
//           <div>
//             <h3>{note.title}</h3>
//             <p>{note.content}</p>
//             <p>{note.createdAt}</p>
//           </div>
//         })}
//       </section>
//     </div>
//   );
// }
