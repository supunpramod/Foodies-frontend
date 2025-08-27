import React, { useState, useEffect } from "react";

// 🔹 Import Images from assets
import food1 from "../assets/food_item/food_item_1.png";
import food2 from "../assets/food_item/food_item_2.png";
import food3 from "../assets/food_item/food_item_3.png";
import food4 from "../assets/food_item/food_item_4.png";
import food5 from "../assets/food_item/food_item_5.png";
import food6 from "../assets/food_item/food_item_6.png";

import chef1 from "../assets/team/chefs_1.png";
import chef2 from "../assets/team/chefs_2.png";
import chef3 from "../assets/team/chefs_3.png";

import aboutImg from "../assets/about.png";
import bookingBg from "../assets/booking_tabel_bg.png";
import introBg from "../assets/intro_video_bg.png";

import iconLeft1 from "../assets/icon/left_1.svg";
import iconLeft2 from "../assets/icon/left_2.svg";
import playIcon from "../assets/icon/play.svg";

import client1 from "../assets/client/client_1.png";

import blog1 from "../assets/blog/blog_1.png";
import blog2 from "../assets/blog/blog_2.png";
import blog3 from "../assets/blog/blog_3.png";

const Home = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [chefs, setChefs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      // Hardcoded menu items
      const hardcodedMenuItems = [
        { _id: 1, title: "Indian Burger", describe: "Was brean shed moveth day yielding tree yielding day were female and", price: 12.99, picture: food1 },
        { _id: 2, title: "Cremy Noodles", describe: "Was brean shed moveth day yielding tree yielding day were female and", price: 14.5, picture: food2 },
        { _id: 3, title: "Honey Meat", describe: "Was brean shed moveth day yielding tree yielding day were female and", price: 18.75, picture: food3 },
        { _id: 4, title: "Italian Pizza", describe: "Authentic Italian pizza with fresh ingredients", price: 16.99, picture: food4 },
        { _id: 5, title: "Fresh Salad", describe: "Healthy salad with seasonal vegetables", price: 9.99, picture: food5 },
        { _id: 6, title: "Chocolate Cake", describe: "Decadent chocolate cake for dessert lovers", price: 8.5, picture: food6 },
      ];

      // Hardcoded chefs
      const hardcodedChefs = [
        { _id: 1, name: "John Smith", position: "Head Chef", image: chef1, social: [{ icon: "fab fa-facebook-f", link: "#" }, { icon: "fab fa-twitter", link: "#" }, { icon: "fab fa-instagram", link: "#" }] },
        { _id: 2, name: "Emma Johnson", position: "Pastry Chef", image: chef2, social: [{ icon: "fab fa-facebook-f", link: "#" }, { icon: "fab fa-twitter", link: "#" }, { icon: "fab fa-instagram", link: "#" }] },
        { _id: 3, name: "Michael Brown", position: "Sous Chef", image: chef3, social: [{ icon: "fab fa-facebook-f", link: "#" }, { icon: "fab fa-twitter", link: "#" }, { icon: "fab fa-instagram", link: "#" }] },
      ];

      setMenuItems(hardcodedMenuItems);
      setChefs(hardcodedChefs);
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  // if (loading) {
  //   return (
  //     <div className="font-sans text-center py-20">
  //       <p className="text-xl font-semibold text-orange-500">Loading delicious items...</p>
  //     </div>
  //   );
  // }

  return (
    <div className="font-sans">
      {/* Banner Section */}
      <section className="banner_part bg-cover bg-center py-32" style={{ backgroundImage: `url(${bookingBg})` }}>
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap items-center">
            <div className="w-full lg:w-1/2">
              <div className="banner_text text-white space-y-4">
                <h5 className="text-xl font-medium">Expensive but the best</h5>
                <h1 className="text-5xl font-bold leading-tight">Deliciousness jumping into the mouth</h1>
                <p className="text-lg">
                  Together creeping heaven upon third dominion be upon won't darkness rule land
                  behold it created good saw after she'd Our set living. Signs midst dominion
                  creepeth morning
                </p>
                <div className="flex flex-wrap items-center gap-4">
                  <a href="#" className="bg-white text-black px-6 py-3 rounded-full font-medium flex items-center gap-2 hover:bg-orange-500 hover:text-white transition-colors">
                    Reservation <img src={iconLeft1} alt="" />
                  </a>
                  <a href="https://www.youtube.com/watch?v=pBFQdxA-apI" className="flex items-center gap-2 text-white hover:text-orange-300 transition-colors">
                    <span><img src={playIcon} alt="" /></span> Watch our story
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Exclusive Items Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 w-full lg:w-5/12 space-y-2">
            <p className="text-lg text-orange-500">Popular Dishes</p>
            <h2 className="text-4xl font-bold">Our Exclusive Items</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[food1, food2, food3].map((img, i) => (
              <div key={i} className="single_item bg-white rounded-lg overflow-hidden shadow-md transition-transform hover:scale-105">
                <div className="p-4">
                  <img src={img} alt={`food-${i}`} className="w-full" />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-2">Dish {i + 1}</h3>
                  <p className="text-gray-600 mb-4">Sample description here...</p>
                  <a href="#" className="text-orange-500 font-medium flex items-center gap-2 hover:text-orange-700 transition-colors">
                    Read More <img src={iconLeft2} alt="" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 flex flex-wrap items-center">
          <div className="w-full sm:w-1/3 lg:w-5/12 order-2 sm:order-1">
            <img src={aboutImg} alt="About" className="w-full" />
          </div>
          <div className="w-full sm:w-2/3 lg:w-4/12 order-1 sm:order-2 sm:pl-10 space-y-4">
            <h5 className="text-lg text-orange-500">Our History</h5>
            <h2 className="text-4xl font-bold">Where The Food's As Good As The Root Beer.</h2>
            <h4 className="text-xl font-medium">Satisfying people hunger for simple pleasures</h4>
            <p className="text-gray-600">May over was. Be signs two. Spirit. Brought said dry own firmament lesser best...</p>
            <a href="#" className="text-orange-500 font-medium flex items-center gap-2 hover:text-orange-700 transition-colors">
              Read More <img src={iconLeft2} alt="" />
            </a>
          </div>
        </div>
      </section>

      {/* Food Menu Section */}
      <section className="py-20 bg-gray-100">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-between mb-12">
            <div className="w-full lg:w-5/12 space-y-2">
              <p className="text-lg text-orange-500">Popular Menu</p>
              <h2 className="text-4xl font-bold">Delicious Food Menu</h2>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {menuItems.map((item) => (
              <div key={item._id} className="flex items-center gap-4 bg-white p-4 rounded-lg shadow-sm hover:shadow-md">
                <img src={item.picture} alt={item.title} className="w-20 h-20 object-cover rounded-lg" />
                <div>
                  <h3 className="text-xl font-bold">{item.title}</h3>
                  <p className="text-gray-600">{item.describe}</p>
                  <h5 className="text-orange-500 font-bold">${item.price.toFixed(2)}</h5>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="py-32 bg-cover bg-center" style={{ backgroundImage: `url(${introBg})` }}>
        <div className="container mx-auto px-4 text-center text-white">
          <h2 className="text-4xl font-bold mb-8">Expect The Best</h2>
          <div className="flex justify-center">
            <a href="https://www.youtube.com/watch?v=pBFQdxA-apI" className="bg-white text-orange-500 w-16 h-16 rounded-full flex items-center justify-center text-2xl hover:bg-orange-500 hover:text-white transition-colors">
              ▶
            </a>
          </div>
        </div>
      </section>

      {/* Chefs Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 w-full lg:w-5/12 space-y-2">
            <p className="text-lg text-orange-500">Team Member</p>
            <h2 className="text-4xl font-bold">Our Experience Chefs</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {chefs.map((chef) => (
              <div key={chef._id} className="bg-white rounded-lg overflow-hidden shadow-md text-center hover:scale-105 transition-transform">
                <div className="p-4">
                  <img src={chef.image} alt={chef.name} className="w-48 h-48 object-cover rounded-full mx-auto" />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-2">{chef.name}</h3>
                  <p className="text-gray-600 mb-4">{chef.position}</p>
                  <div className="flex justify-center gap-4">
                    {chef.social?.map((s, i) => (
                      <a key={i} href={s.link} className="text-gray-600 hover:text-orange-500 text-xl">
                        <i className={s.icon}></i>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-100">
        <div className="container mx-auto px-4">
          <div className="mb-12 w-full lg:w-5/12 space-y-2">
            <p className="text-lg text-orange-500">Testimonials</p>
            <h2 className="text-4xl font-bold">Customers Feedback</h2>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-sm flex flex-col md:flex-row items-center gap-6">
            <img src={client1} alt="Mosan Cameron" className="w-20 h-20 rounded-full" />
            <div>
              <p className="text-gray-600 mb-4">Also made from. Give may saying meat there from heaven it lights face had...</p>
              <h4 className="font-bold">Mosan Cameron, <span className="text-gray-600 font-normal">Executive of FedEx</span></h4>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 w-full lg:w-5/12 space-y-2">
            <p className="text-lg text-orange-500">Recent News</p>
            <h2 className="text-4xl font-bold">Latest From Blog</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[blog1, blog2, blog3].map((img, i) => (
              <div key={i} className="bg-white rounded-lg overflow-hidden shadow-md hover:scale-105 transition-transform">
                <div className="p-4">
                  <img src={img} alt={`Blog-${i}`} className="w-full" />
                </div>
                <div className="p-6">
                  <div className="flex flex-wrap gap-4 mb-4">
                    <a href="#" className="text-gray-600 hover:text-orange-500">Apr 06, 2019</a>
                    <a href="#" className="text-gray-600 hover:text-orange-500"># Food News</a>
                  </div>
                  <h3 className="text-2xl font-bold mb-4">
                    <a href="#" className="hover:text-orange-500">Adama kind deep gatherin first over fter his great</a>
                  </h3>
                  <a href="#" className="text-orange-500 font-medium flex items-center gap-2 hover:text-orange-700 transition-colors">
                    Read More <img src={iconLeft1} alt="" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
