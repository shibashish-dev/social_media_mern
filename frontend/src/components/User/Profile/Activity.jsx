import React from "react";

const Activity = () => {
  return (
    <>
      <div className="bg-base-100 rounded-2xl shadow-xl p-4">
        <h3 className="text-lg font-bold mb-4">People also viewed</h3>
        <ul className="space-y-4">
          {[
            { name: "Amanda Reyes", title: "Marketing Manager at Alibaba" },
            { name: "Han Ryujin", title: "CTO at Google" },
            { name: "Paul Arriola", title: "Lead Engineer at Tesla" },
            { name: "Tafari Sans", title: "Principal Designer at Spotify" },
            {
              name: "Velasco Timmer",
              title: "Sr. Product Designer at Netflix",
            },
            { name: "Han Soo Hee", title: "Actor, Public Figure" },
            { name: "Salsabilla Asley", title: "Content Creator" },
          ].map((person, index) => (
            <li key={index} className="flex items-center space-x-4">
              <div className="avatar">
                <div className="w-10 rounded-full">
                  <img
                    src={`https://i.pravatar.cc/100?img=${index + 1}`}
                    alt={person.name}
                  />
                </div>
              </div>
              <div className="flex-1">
                <p className="font-semibold text-sm">{person.name}</p>
                <p className="text-xs text-gray-500">{person.title}</p>
              </div>
              <button className="btn btn-sm btn-outline">+</button>
            </li>
          ))}
        </ul>
        <button className="btn btn-link text-primary mt-4">Show more</button>
      </div>
    </>
  );
};

export default Activity;
