import React from 'react';
import { useNavigate } from 'react-router-dom';
import introduce from '../assets/images/introduce.png';
import shadow from '../assets/images/shadow.png';

const Introduce: React.FC = () => {
  const navigate = useNavigate();

  const handleContinue = () => {
    navigate('/login');
  };

  return (
    <div className="w-full min-h-screen flex flex-col overflow-hidden">
      <div className="h-[469px] bg-brand-orange relative">
        <img
          src={introduce}
          alt="introduce"
          className="w-[300px] h-[260px] object-contain absolute bottom-[50px] left-1/2 transform -translate-x-1/2"
        />
        <img
          src={shadow}
          alt="shadow"
          className="absolute bottom-[34px] left-1/2 transform -translate-x-1/2 w-[260px] mt-2"
        />
      </div>
      <div className="flex-1 bg-white p-8 box-border flex flex-col justify-center text-center">
        <h2 className="text-2xl font-bold text-brand-dark-blue">
          Get The Freshest Fruit Salad Combo
        </h2>
        <p className="mt-4 text-brand-gray-purple">
          We deliver the best and freshest fruit salad in town. Order for a combo today!!!
        </p>
        <button
          onClick={handleContinue}
          className="mt-10 bg-brand-orange text-white rounded-lg py-4 w-full max-w-xs mx-auto hover:opacity-90 transition"
        >
          Let’s Continue
        </button>
      </div>
    </div>
  );
};

export default Introduce;
