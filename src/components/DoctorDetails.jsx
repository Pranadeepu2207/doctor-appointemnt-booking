import { useParams, useNavigate } from "react-router";
import { doctors } from "./DoctorsData";


const DoctorDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const doctor = doctors.find((doc) => doc.id === parseInt(id));

    if (!doctor) {
        return <p>Doctor not found</p>;
    }

    const onHandleAppointment = () => {
        navigate(`/book-appointment/${doctor.id}`);
    }

    return (
        <div className="container mx-auto p-4 flex flex-col items-center bg-blend-overlay shadow-lg rounded-lg md:w-2xl">
            <img src={doctor.image} alt={doctor.name} className="h-48 w-48 rounded-full object-cover mb-4" />
            <h1 className="text-4xl mb-4 font-bold text-black">{doctor.name}</h1>
            <p className="text-lg text-gray-600">{doctor.about}</p>
            <p className={doctor.availability ? "text-green-500 text-2xl" : "text-red-500 text-2xl"}>
                {doctor.availability ? "Available" : "Unavailable"}
            </p>
            {doctor.availability && (
                <button type="button" className="mt-4 bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-800" onClick={onHandleAppointment}>
                    Book Appointment
                </button>
            )}
        </div>
    )
}

export default DoctorDetails;
