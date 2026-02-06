import { Link } from "react-router-dom";
import '../screens/home.css'

type ButtonProps={
    to:string,
    text:string
}

export default function Button({to,text}: ButtonProps) {
  return (
    <div className="cta-section">
      <Link to={to} className="cta-button">
        {text}
      </Link>
    </div>
  );
}
