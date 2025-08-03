
import { Link } from "react-router";
import { useState } from "react";

import { doctors } from "./DoctorsData";


const DoctorsList = () => {
    const [searchItem, setSearchItem] = useState("");

    const filteredDoctors = doctors.filter(doctor =>
        doctor.name.toLowerCase().includes(searchItem) || doctor.specialty.toLowerCase().includes(searchItem)
    );

    const onChangeSearchInput = (e) => {
        const searchValue = e.target.value.toLowerCase();
        setSearchItem(searchValue);
    };

    return (
        <div className="container mx-auto p-4">
            <h1 className="text-4xl mb-4 font-bold text-black">Doctors List</h1>
            <input type="search" placeholder="Search doctors, specialties..." className="mb-4 p-2 border rounded w-75" onChange={onChangeSearchInput} />
            <ul className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
                {filteredDoctors.map((doctor) => (
                    <Link to={`/doctor/${doctor.id}`} key={doctor.id}>
                        <li
                            key={doctor.id}
                            className="flex flex-col items-center text-center bg-blend-overlay p-6 rounded-lg space-y-2 shadow h-full  hover:shadow-lg transition-shadow duration-300"
                        >
                            <img
                                className="h-24 w-24 rounded-full object-cover mb-4"
                                src={doctor.image}
                                alt={doctor.name}
                            />
                            <p className="text-lg font-semibold text-black">{doctor.name}</p>
                            <p className="font-medium text-gray-500">{doctor.specialty}</p>
                            <p className="text-sm text-gray-500">Experience: {doctor.experience}</p>
                            <p className={doctor.availability ? "text-green-500" : "text-red-500"}>
                                {doctor.availability ? "Available" : "Not Available"}
                            </p>
                        </li>
                    </Link>
                ))}
            </ul>

        </div>
    );
};

export default DoctorsList;
