import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-start">
      {/* Hero Section */}
      <section className="w-full relative">
        <img
          src="/images/restaurant-hero.jpg"  // <- сюда путь к твоему фото
          alt="Restaurant"
          className="w-full h-[60vh] object-cover"
        />
        <div className="absolute inset-0 bg-white/30"></div>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 drop-shadow-md">
            Добро пожаловать в EatSpace
          </h1>
          <p className="mt-4 text-lg md:text-xl text-gray-700 max-w-2xl">
            Где встречаются стиль, уют и вкус. Попробуйте лучшее меню, созданное для вас.
          </p>
          <Link
            to="/catalog"
            className="mt-8 inline-block bg-orange-500 text-white px-8 py-3 rounded-lg shadow-lg hover:bg-orange-600 transition"
          >
            Посмотреть меню
          </Link>
        </div>
      </section>

      <section className="mt-16 px-6 text-gray-800 max-w-5xl">
        <h2 className="text-3xl font-semibold mb-6">Наши особенности</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-bold mb-2">Свежие ингредиенты</h3>
            <p className="text-gray-600">
              Мы используем только лучшие продукты, местные и сезонные.
            </p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-bold mb-2">Уютная атмосфера</h3>
            <p className="text-gray-600">
              Современный интерьер, приглушённое освещение и комфортные зоны.
            </p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-bold mb-2">Быстрая доставка</h3>
            <p className="text-gray-600">
              Закажите онлайн и получите еду в кратчайшие сроки.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
