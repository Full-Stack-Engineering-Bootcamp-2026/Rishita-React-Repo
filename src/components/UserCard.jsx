function UserCard({name,bio,role="Member"}){
    return (
        <div className="user-card" style={{border:"2px solid #f28585",padding:"20px",margin:"12px",borderRadius:"10px",width:"200px",}}>
            <h2>{name}</h2>
            <h3>{bio}</h3>
            <h4>Role :{role}</h4>
        </div>
    );
}
export default UserCard;