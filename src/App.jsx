import ProfileCard from "./ProfileCard";
import profileImage from "./assets/prithu.jpg";

function App() {
  return (
    <ProfileCard
      image={profileImage}
      name="Prithunandanan K S"
      role="AI & Data Science Student"
      bio="Aspiring Software Architect, passionate about AI, Full Stack Development, and Building Scalable Systems."
    />
  );
}

export default App;
