import { Card } from "react-bootstrap";

const Player = ({
  name = "Unknown",
  team = "N/A",
  nationality = "N/A",
  jerseyNumber = "N/A",
  age = "N/A",
  imageUrl = "https://via.placeholder.com/300",
}) => {
  const cardStyle = {
    width: "18rem",
    margin: "15px",
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
    borderRadius: "10px",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
    cursor: "pointer",
  };

  const imageStyle = {
    height: "250px",
    objectFit: "contain",
    borderRadius: "10px 10px 0 0",
    padding: "10px",
    backgroundColor: "#fff",
  };

  const textStyle = {
    fontWeight: "bold",
    color: "#333",
  };

  const infoStyle = {
    fontSize: "14px",
    color: "#666",
  };

  return (
    <Card
      style={cardStyle}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-10px)";
        e.currentTarget.style.boxShadow = "0 8px 16px rgba(0, 0, 0, 0.3)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 4px 8px rgba(0, 0, 0, 0.2)";
      }}
    >
      <Card.Img variant="top" src={imageUrl} style={imageStyle} alt={name} />
      <Card.Body>
        <Card.Title style={textStyle}>{name}</Card.Title>
        <Card.Text style={infoStyle}>
          <div>
            <strong>Team:</strong> {team}
          </div>
          <div>
            <strong>Nationality:</strong> {nationality}
          </div>
          <div>
            <strong>Jersey Number:</strong> {jerseyNumber}
          </div>
          <div>
            <strong>Age:</strong> {age}
          </div>
        </Card.Text>
      </Card.Body>
    </Card>
  );
};

export default Player;
