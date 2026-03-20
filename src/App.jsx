// import UserCard from "./components/UserCard";

// function App() {
//   return (
//     <div style={{ display: "flex", justifyContent: "space-between", gap: "30px" }}>
      
//       <UserCard 
//         name="Rishita Pathak" 
//         bio="Aspiring Software Engineer & React Learner " 
//         role="Developer"
//       />

//       <UserCard 
//         name="Priya Agrhari" 
//         bio="Frontend enthusiast who loves UI design "
//       />

//       <UserCard 
//         name="Aman Sharma" 
//         bio="Who loves to play with data" 
//         role="Data Scientist"
//       />

//     </div>
//   );
// }

// export default App;

import UserCard from "./components/UserCard";

function App() {

  const users = [
    {
      name:"Rishita Pathak" ,
         bio:"Aspiring Software Engineer & React Learner " ,
      role:"Developer"
    },
    {
      name: "Priya Sharma",
      bio: "Frontend enthusiast "
    },
    {
      name: "Aman Verma",
      bio: "Backend developer ",
      role: "Backend Engineer"
    }
  ];

  return (
    <div style={{ display: "inline-flex", gap: "30px", justifyContent: "space-evenly" }}>
      
      {users.map((user, index) => (
        <UserCard 
          key={index}
          name={user.name}
          bio={user.bio}
          role={user.role}
        />
      ))}

    </div>
  );
}

export default App;