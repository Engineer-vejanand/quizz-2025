import { useNavigate } from "react-router-dom";

const CategoryCard = ({ id, name, image }) => {
  const navigate = useNavigate();
  return (
    <div
      onClick={() => navigate(`/quiz/${id}`)}
      className="cursor-pointer bg-white shadow-md hover:shadow-lg transition rounded-xl overflow-hidden"
    >
      <img src={image} alt={name} className="h-40 w-full object-cover" />
      <div className="p-4 text-center">
        <h2 className="text-lg font-semibold text-gray-800">{name}</h2>
      </div>
    </div>
  );
};

export default CategoryCard;
