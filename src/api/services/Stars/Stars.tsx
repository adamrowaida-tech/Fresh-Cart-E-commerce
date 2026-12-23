// components/Stars.jsx
import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";

export default function Stars({ rating = 0 }) {
  const stars = [];

  for (let i = 1; i <= 5; i++) {
    if (rating >= i) {
      stars.push(<FaStar key={i} />);
    } else if (rating >= i - 0.5) {
      stars.push(<FaStarHalfAlt key={i} />); 
    } else {
      stars.push(<FaRegStar key={i} />); 
    }
  }

  return <span className="flex text-yellow-400">{stars}</span>;
}
