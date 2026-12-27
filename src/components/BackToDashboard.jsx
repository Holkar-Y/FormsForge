import { useNavigate } from "react-router-dom";

const BackToDashboard = () => {
  const navigate = useNavigate();

  return (
    <button
      type="button"
      onClick={() => navigate("/")}
      className="bg-brand text-fuchsia-100 px-4 py-2 rounded-lg hover:bg-fuchsia-900 transition font-medium"
    >
      ← Back to Dashboard
    </button>
  );
};

export default BackToDashboard;