import React from "react";
import { ShoppingCart } from "lucide-react";

const MenuCard = ({ image, title, description, price }) => {
  return (
    <div className="bg-bg-muted rounded-lg p-6 flex flex-col items-start gap-4 hover:bg-white/5 transition-all duration-300 group">
      {/* Image Container */}
      <div className="w-full h-48 flex items-center justify-center overflow-hidden rounded-lg">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
      </div>

      {/* Content */}
      <div className="w-full flex flex-col gap-2">
        <h3 className="text-text-base text-lg font-semibold text-left">{title}</h3>
        <p className="text-text-muted text-sm text-left leading-relaxed">
          {description}
        </p>
      </div>

      {/* Price and Cart */}
      <div className="w-full flex items-center justify-between mt-auto">
        <span className="text-text-base text-xl font-bold">${price}</span>
        <button className="border border-white/10 p-2.5 rounded-full transition-all duration-300 hover:scale-110 active:scale-95">
          <ShoppingCart className="w-5 h-5 text-text-base" />
        </button>
      </div>
    </div>
  );
};

export default MenuCard;
