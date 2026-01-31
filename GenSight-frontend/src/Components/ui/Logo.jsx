import {img} from "../../assets/logo/logo.png"

const Logo = ({
  alt = "Logo",
  width = 40,
  height = 40,
  className = "",
  onClick,
}) => {
  return (
    <img
      src={img}
      alt={alt}
      width={width}
      height={height}
      onClick={onClick}
      className={`object-contain cursor-pointer ${className}`}
      loading="lazy"
    />
  );
};

export default Logo;
