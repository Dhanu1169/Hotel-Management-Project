import { useParams } from "react-router-dom";

const Booking = () => {
  const { id } = useParams();

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">
        Booking Hotel ID: {id}
      </h1>

      <p className="mt-4 text-green-600">
        Booking UI coming next
      </p>
    </div>
  );
};

export default Booking;
