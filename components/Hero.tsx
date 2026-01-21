import { FC, ReactNode } from "react";

interface HeroProps {
  title: string;
  description: string;
  children?: ReactNode;
}

export const Hero: FC<HeroProps> = ({ title, description, children }) => {
  return (
    <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-5xl font-bold mb-6">{title}</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-8">
            {description}
          </p>
          {children}
        </div>
      </div>
    </div>
  );
};
