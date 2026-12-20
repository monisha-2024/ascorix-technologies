
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

function BackButton() {
  const navigate = useNavigate();

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate("/");
    }
  };

  return (
    <button
      type="button"
      className="back-button"
      onClick={handleBack}
    >
      <ArrowLeft size={18} />
      Back
    </button>
  );
}

export default BackButton;
