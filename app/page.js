
import Image from "next/image";
import hero from "../public/hero.png";
import { use } from "react";
import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient();

export default async function Home() {
  const foods = await prisma.foods.findMany({ orderBy: { createdAt: 'desc' } })
  return (
    <main className="font-sans min-h-screen ">
      <section
        className="flex flex-col items-center justify-center text-center py-16 px-4 relative"
        style={{
          backgroundImage: `url(${hero.src})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="bg-opacity-80 rounded-xl p-8 shadow-lg max-w-2xl mx-auto">
          <h1
            className="text-5xl sm:text-6xl font-extrabold text-pink-600 mb-4 animate-fade-in-down"
            style={{ animationDelay: "0.1s", animationFillMode: "both" }}
          >
            Fast & Fresh Food Delivery
          </h1>
          <p
            className="text-lg sm:text-2xl text-gray-100 mb-8 rounded px-4 py-2 shadow-lg animate-fade-in"
            style={{ animationDelay: "0.3s", animationFillMode: "both" }}
          >
            Order delicious meals from top restaurants and get them delivered to your doorstep in minutes. Enjoy convenience, variety, and great taste—online!
          </p>
          <a href="/foodlist"
            className="bg-pink-500 hover:bg-pink-600 text-white font-semibold px-8 py-3 rounded shadow transition animate-fade-in-up"
            style={{ animationDelay: "0.5s", animationFillMode: "both" }}>
          
            Order Now
          </a>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 px-4 ">
        <h2 className="text-3xl font-bold text-center text-pink-500 mb-8 animate-fade-in-down" style={{ animationDelay: "0.1s", animationFillMode: "both" }}>
          How Food Delivery Works
        </h2>
        <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center mb-4">
              <span className="text-pink-500 text-2xl font-bold">1</span>
            </div>
            <h3 className="font-semibold mt-2 mb-2 animate-fade-in-down" style={{ animationDelay: "0.2s", animationFillMode: "both" }}>Browse & Select</h3>
            <p className="text-gray-600 text-center animate-fade-in" style={{ animationDelay: "0.3s", animationFillMode: "both" }}>
              Explore top restaurants and choose your favorite dishes from our menu.
            </p>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center mb-4">
              <span className="text-pink-500 text-2xl font-bold">2</span>
            </div>
            <h3 className="font-semibold mt-2 mb-2 animate-fade-in-down" style={{ animationDelay: "0.2s", animationFillMode: "both" }}>Place Your Order</h3>
            <p className="text-gray-600 text-center animate-fade-in" style={{ animationDelay: "0.3s", animationFillMode: "both" }}>
              Add items to your cart, enter delivery details, and confirm your order securely.
            </p>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center mb-4">
              <span className="text-pink-500 text-2xl font-bold">3</span>
            </div>
            <h3 className="font-semibold mt-2 mb-2 animate-fade-in-down" style={{ animationDelay: "0.2s", animationFillMode: "both" }}>Track & Enjoy</h3>
            <p className="text-gray-600 text-center animate-fade-in" style={{ animationDelay: "0.3s", animationFillMode: "both" }}>
              Track your delivery in real-time and enjoy fresh food at your doorstep.
            </p>
          </div>
        </div>
      </section>
      <section className="py-16 px-4">
        <h2 className="text-3xl font-bold text-center text-pink-500 mb-8 animate-fade-in-down" style={{ animationDelay: "0.1s", animationFillMode: "both" }}>
          Featured Dishes
        </h2>
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8">
          {foods.slice(0, 3).map((food, idx) => (

            <div key={food.id} className="rounded-lg shadow p-4 flex flex-col items-center border border-pink-500 animate-fade-in-up" style={{ animationDelay: `${0.2 + idx * 0.1}s`, animationFillMode: "both" }}>
              {console.log(food)}
              <img src={food.imagePath.path} alt={food.name} width={120} height={120} className="rounded" />
              <h4 className="font-semibold mt-4">{food.name}</h4>
              <p className="text-gray-600 text-center text-sm mt-2">{food.description}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="py-16 px-4 ">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-pink-500 mb-4 animate-fade-in-down" style={{ animationDelay: "0.1s", animationFillMode: "both" }}>
            Why Choose QuickBite?
          </h2>
          <p className="text-gray-600 mb-8 animate-fade-in" style={{ animationDelay: "0.3s", animationFillMode: "both" }}>
          QuickBite delivers your favorite meals fast, fresh, and hassle-free. Enjoy a curated menu, reliable service, and real-time tracking—making every meal convenient and delicious.E-Gift makes gifting effortless and joyful. With instant delivery, a wide selection, and a seamless experience, you can make every occasion special.
          </p>
          <a href="foodlist" className="bg-pink-500 hover:bg-pink-600 text-white font-semibold px-8 py-3 rounded shadow transition animate-fade-in-up" style={{ animationDelay: "0.5s", animationFillMode: "both" }}>
            Start Order Now
          </a>
        </div>
      </section>
    </main>
  );
}
