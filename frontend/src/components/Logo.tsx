
      interface LogoProps {
  size?: "sm" | "md" | "lg";
  showText?: boolean;
}

const Logo = ({ size = "md", showText = true }: LogoProps) => {
  const sizeClasses = {
    sm: "h-6 w-6",
    md: "h-8 w-8",
    lg: "h-12 w-12",
  };

  const textSizes = {
    sm: "text-lg",
    md: "text-xl",
    lg: "text-3xl",
  };

  return (
    <div className="flex items-center gap-3">
      <div className={`${sizeClasses[size]} relative`}>
        {/* Glowing cube with hexagonal pattern */}
        <div className="absolute inset-0 bg-linear-to-br from-indigo-600 to-indigo-500 rounded-lg rotate-45 opacity-20"></div>
        <div className="relative bg-linear-to-br from-indigo-600 to-indigo-500 rounded-lg p-1 shadow-lg shadow-indigo-500/50">
          <div className="bg-[#0a0a0a] rounded-md h-full w-full flex items-center justify-center">
            <div className="w-3 h-3 bg-linear-to-br from-indigo-400 to-indigo-600 rounded-sm rotate-45"></div>
          </div>
        </div>
      </div>
      {showText && (
        <span className={`${textSizes[size]} font-bold text-white`}>
          MERN Genie
        </span>
      )}
    </div>
  );
};

export default Logo;
     