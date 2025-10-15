import React from "react";

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1a1a1a] to-black text-white pt-24 pb-20 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-5xl font-bold text-orange-500 mb-6">О EatSpace</h1>
        <p className="text-gray-300 text-lg leading-relaxed mb-8">
          FoodZone — это место, где вкус, уют и атмосфера соединяются в одном
          пространстве. Мы готовим только из свежих ингредиентов и с любовью 💛.
        </p>

        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-xl border border-white/10">
          <h2 className="text-2xl font-semibold mb-4 text-orange-400">
            🍴 Наша миссия
          </h2>
          <p className="text-gray-300 mb-6">
            Сделать каждый ваш визит незабываемым, будь то семейный ужин, встреча
            с друзьями или романтический вечер.
          </p>

          <h2 className="text-2xl font-semibold mb-4 text-orange-400">
            📍 Где нас найти
          </h2>
          <p className="text-gray-300">
            Мы находимся в сердце Алматы — ул. Абая 123. Добро пожаловать ❤️
          </p>
        </div>
      </div>
    </div>
  );
}
