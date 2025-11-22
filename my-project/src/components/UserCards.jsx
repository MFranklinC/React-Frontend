const UserCards = ({ users }) => {
  return (
    <>
    <section className = "bg-pink-300">
       {users.map((user, index) =>{
        <div className= "p-10 bg-pink=500 m-3" key={index}>
            <h5>{user.name}</h5>
            <h5>{user.email}</h5>
            <h6>{user.passwordx}</h6>
        </div>
       })}
    </section>
    </>
  );
}

export default UserCards;
