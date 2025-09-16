import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import register from '../assets/images/register.png';
import shadow from '../assets/images/shadow.png';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/home');
  };

  return (
     <div className="w-full min-h-screen flex flex-col overflow-hidden">
      <div className="h-[469px] bg-brand-orange relative">
        <img
          src={register}
          alt="introduce"
          className="w-[300px] h-[260px] object-contain absolute bottom-[50px] left-1/2 transform -translate-x-1/2"
        />
        <img
          src={shadow}
          alt="shadow"
          className="absolute bottom-[34px] left-1/2 transform -translate-x-1/2 w-[260px] mt-2"
        />
      </div>
      <div className="flex-1 bg-white p-8 box-border flex flex-col justify-start text-left">
        <h2 className="text-lg font-semibold text-brand-dark-blue">
          What is your firstname?
        </h2>
        <input
          type="text"
          placeholder="Chris"
          className="mt-4 p-4 rounded-lg bg-gray-100 text-gray-500 placeholder-gray-400 focus:outline-none"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button
          onClick={handleSubmit}
          className="mt-10 bg-brand-orange text-white rounded-lg py-4 w-full max-w-xs mx-auto hover:opacity-90 transition"
        >
          Start Ordering
        </button>
      </div>
    </div>
  );
};

export default Login;
