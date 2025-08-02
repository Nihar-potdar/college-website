function Card({ img, title, cardtitle, description }) {
  return (
    <div
      className="card flex flex-col m-5 group  overflow-hidden group 
     bg-[#1E1E1E] w-full sm:w-[48%] md:w-[30%] lg:w-[30%] h-[600px] 
     shadow-sm hover:shadow-2xl  hover:bg-[#292C2F] 
      transition duration-500 ease-in-out  rounded-none mx-3"
    >
      <img
        src={img}
        alt={title}
        className="border-b mb-4 w-full h-64 overflow-hidden aspect-16/9 
         group-hover:scale-110 group-hover:opacity-90 object-cover
          transition-all duration-500 object-fit:cover "
      />
      <div className="card-body px-8 p-4 w-full">
        <h2
          className="relative uppercase text-xl font-sans font-light 
           underline-offset-8 w-fit "
        >
            <span className="relative z-10 block">
          {cardtitle}
          </span>
           <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-red-500 tr
            ansition-all duration-300 group-hover:w-full"></span>
        </h2>
        <p>{description}</p>
      </div>
      <figure></figure>
    </div>
  );
}

export default Card;
