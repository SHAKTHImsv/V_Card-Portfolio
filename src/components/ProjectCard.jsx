import React from "react";

function ProjectCard(props) {
  const handleClick = () => {
    if (props.url) {
      // Opens the URL in a new tab
      window.open(props.url, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <div>
      <div className="flex flex-col items-center p-4 justify-center border-0 rounded-xl bg-black">
        <img
          src={props.image}
          alt={props.name}
          className="rounded-xl h-50 w-100 object-cover"
        />
        <h3 className="text-white font-bold mt-2">{props.name}</h3>
        <button
          onClick={handleClick}
          className="bg-orange-600 mt-2 text-white border-0 rounded-xl p-2 hover:bg-orange-700 transition-colors"
        >
          Explore in GitHub
        </button>
      </div>
    </div>
  );
}

export default ProjectCard;
