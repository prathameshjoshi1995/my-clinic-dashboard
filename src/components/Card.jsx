//src/components/Card

const Card = ({ children, className }) => {
  return (
    <div className={`card ${className} `}>
      <div className="card-body max-h-[70vh] overflow-y-auto scrollbar-hide">{children}</div>
    </div>
  );
};

export default Card;
