import "./App.css";

function ProfileCard(props) {
  return (
    <div className="container">
      <div className="card">
        <img src={props.image} alt={props.name} />

        <h2>{props.name}</h2>

        <h3>{props.role}</h3>

        <p>{props.bio}</p>
      </div>
    </div>
  );
}

export default ProfileCard;
