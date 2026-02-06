
import './about.css'
import Button from "../components/Button";

export default function About() {
  return (
    <div className="about-container">
      <div className="about-content">
        <h1 className="about-title">About title</h1>
       <div className="about-section">
          <p className="about-text">
            {" "}
            Welcome to our application! We're passionate about building modern
            web applications using the latest technologies and best practices.
          </p>
        </div>
      </div>

      <Button to="/" text="Back to home"/>
    </div>
  );
}




