const UserList = ({ users }) => {
  return (
    <div className="user-container">
      {users.map(user => (
        <div className="user-card" key={user.id}>
          <h3>{user.name}</h3>
          <p>{user.email}</p>
          <span>{user.phone}</span>
        </div>
      ))}
    </div>
  );
};

export default UserList;
