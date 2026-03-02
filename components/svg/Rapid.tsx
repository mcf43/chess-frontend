import React from "react";

interface ClockIconProps {
  className?: string;
  width?: number | string;
  height?: number | string;
}

const Rapid: React.FC<ClockIconProps> = ({
  className,
  width = 21,
  height = 20,
}) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 21 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M0.5 10C0.5 4.48559 4.9856 0 10.5 0C16.0144 0 20.5 4.48559 20.5 10C20.5 15.5144 16.0144 20 10.5 20C4.9856 20 0.5 15.5144 0.5 10ZM2.63992 10C2.63992 14.321 6.15843 17.8601 10.5 17.8601C14.8416 17.8601 18.3601 14.321 18.3601 10C18.3601 5.67901 14.821 2.13992 10.5 2.13992C6.17901 2.13992 2.63992 5.67901 2.63992 10ZM11.2202 9.6916H15.7058C16.1584 9.6916 16.5288 10.0619 16.5288 10.5147C16.5288 10.9673 16.1584 11.3377 15.7058 11.3377H10.3972C9.94449 11.3377 9.57409 10.9673 9.57409 10.5147V4.28007C9.57409 3.8274 9.94449 3.45703 10.3972 3.45703C10.8498 3.45703 11.2202 3.8274 11.2202 4.28007V9.6916Z"
        fill="currentColor"
      />
    </svg>
  );
};

export default Rapid;
