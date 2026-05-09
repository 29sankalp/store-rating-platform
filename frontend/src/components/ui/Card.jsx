const Card = ({ title, value, color }) => {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6">

      <h2 className="text-gray-600 text-lg mb-4">
        {title}
      </h2>

      <h1
        className={`text-5xl font-bold ${color}`}
      >
        {value}
      </h1>

    </div>
  );
};

export default Card;