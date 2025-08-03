import { useParams } from "react-router";
import { useState } from "react";
import { doctors } from "./DoctorsData";

const BookAppointment = () => {
    const { id } = useParams();
    const [confirm, setConfirm] = useState(false);

    const [patientData, setPatientData] = useState({
        name: "",
        email: "",
        date: "",
        time: ""
    });


    const doctor = doctors.find((doc) => doc.id === parseInt(id));

    const onConfirmAppointment = (e) => {
        e.preventDefault();
        setPatientData({
            name: e.target.name.value,
            email: e.target.email.value,
            date: e.target.date.value,
            time: e.target.time.value
        });
        setConfirm(true);
        alert(`Appointment booked with Dr. ${doctor.name} on ${e.target.date.value} at ${e.target.time.value}`);
        e.target.reset();
    }

    return (
        <>
            <div className="container mx-auto p-4 flex flex-col items-center bg-blend-lighten shadow-lg rounded-lg md:w-2xl">
                <h1 className="text-4xl mb-4 font-bold text-black">Book Appointment</h1>
                <form className="w-full max-w-md space-y-4" onSubmit={onConfirmAppointment}>
                    <div className="mb-4">
                        <label className="block text-gray-400 text-sm font-bold mb-2" htmlFor="name">
                            PATIENT NAME
                        </label>
                        <input type="text" id="name" placeholder="Enter Your name" className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700" required />
                    </div>
                    <div className="mb-4">
                        <label className="block text-gray-400 text-sm font-bold mb-2" htmlFor="email">
                            EMAIL
                        </label>
                        <input type="email" id="email" placeholder="Enter Your email" className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700" required />
                    </div>
                    <div className="mb-4">
                        <label className="block text-gray-400 text-sm font-bold mb-2" htmlFor="date">
                            DATE
                        </label>
                        <input type="date" id="date" placeholder="Select a date" className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700" required />
                    </div>
                    <div className="mb-4">
                        <label className="block text-gray-400 text-sm font-bold mb-2" htmlFor="time">
                            TIME
                        </label>
                        <input type="time" id="time" className="shadow border rounded w-full py-2 px-3 text-gray-700" required />
                    </div>
                    <button type="submit" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
                        Confirm Appointment
                    </button>
                </form>
            </div>
            {
                confirm && (
                    <div className="mt-4 p-4 bg-green-100 text-green-800 rounded">
                        <h2 className="text-lg font-semibold">Dear {patientData.name}, Your appointment is confirmed!</h2>
                        <p className="text-sm">You have successfully booked an appointment with {doctor.name}.</p>
                        <p className="text-sm">Date: {patientData.date}</p>
                        <p className="text-sm">Time: {patientData.time}</p>
                    </div>
                )
            }
        </>
    );
};

export default BookAppointment;
