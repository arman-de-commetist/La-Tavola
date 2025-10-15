import React from "react";

const images = [
  "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1a/ac/38/7c/french-inspired-cuisine.jpg",
  "https://pmgroupkz.s3.eu-north-1.amazonaws.com/uploads/esquire/2022/02/rck7hlsq-1024x683.jpeg",
  "https://restolife.kz/upload/information_system_6/6/0/4/item_604/information_items_property_220.jpg",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6GvQk-4yihIMTlxjhQzN36He7xLfAC4HgcDAPkY0GR3mAK8FTkyJ04mEBySZSeKp6Hz4&usqp=CAU",
  "https://stroikaveka54.ru/wp-content/uploads/2025/01/vinnyj-bar-restoran-5.jpg",
  "https://p1.zoon.ru/preview/LcHiOvCNoRfAVTTmancWeA/640x427x85/1/d/2/original_554ad221d12e555a1b8b4582_5a1e640e8a060.jpg",
];

export default function Gallery() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-white pt-24 pb-16 px-6">
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h1 className="text-5xl font-bold text-orange-500 mb-4">
          Галерея нашего ресторана
        </h1>
        <p className="text-gray-300">
          Откройте для себя атмосферу и уют нашего ресторана EatSpace 🍽️
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {images.map((src, index) => (
          <div
            key={index}
            className="rounded-2xl overflow-hidden shadow-lg hover:scale-105 transform transition duration-300 border border-white/10"
          >
            <img
              src={src}
              alt={`Gallery ${index + 1}`}
              className="w-full h-64 object-cover hover:opacity-90 transition"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
