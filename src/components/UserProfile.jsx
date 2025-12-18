const UserProfile = ({ user }) => {
  return (
    <li className="user-card">
      <h3 className="user-card__name">{user.name}</h3>
      <p className="user-card__email">Email: {user.email}</p>
      <p className="user-card__role">Role: {user.role}</p>
    </li>
  );
};

export default UserProfile;
