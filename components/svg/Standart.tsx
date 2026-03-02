// components/svg/SquaresIcon.tsx
import React from "react";

interface SquaresIconProps {
  className?: string; // Tailwind-д өнгө, size дамжуулах
  width?: number | string; // SVG-ийн width
  height?: number | string; // SVG-ийн height
}

const Standart: React.FC<SquaresIconProps> = ({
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
      className={className} // Tailwind class дамжуулна
    >
      <g clipPath="url(#clip0_1801_241731)">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M0.5 0V20H20.5V0H0.5ZM2.16666 1.66667H9.66664V9.16667H2.16666V1.66667ZM18.8333 18.3333H11.3333V10.8333H18.8333V18.3333Z"
          fill="currentColor" // Tailwind class-аар өнгө дамжуулна
        />
      </g>
      <defs>
        <clipPath id="clip0_1801_241731">
          <rect
            width="20"
            height="20"
            fill="white"
            transform="translate(0.5)"
          />
        </clipPath>
      </defs>
    </svg>
  );
};

export default Standart;
