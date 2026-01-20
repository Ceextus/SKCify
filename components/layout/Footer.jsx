'use client';

import React from 'react';
import { Facebook, Twitter, Linkedin } from 'lucide-react';
import { useSiteConfig } from '@/src/context/SiteConfigContext';

const Footer = () => {
  const { siteConfig, isLoaded } = useSiteConfig();

  if (!isLoaded) return null;

  const { brand, contact, footer } = siteConfig;
  
  const productLinks = footer?.productLinks || [];
  const legalLinks = footer?.legalLinks || [];

  return (
    <footer className="bg-base text-text-muted py-24 text-sm border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
        
        {/* Our Products */}
        <div className="space-y-4">
          <h3 className="text-white text-lg font-bold mb-4">{footer?.productsTitle || "Our Products"}</h3>
          <ul className="space-y-3">
            {productLinks.map((link, index) => (
              <li key={index}><a href={link.link} className="hover:text-primary transition-colors">{link.name}</a></li>
            ))}
          </ul>
        </div>

        {/* Legal Information */}
        <div className="space-y-4">
          <h3 className="text-white text-lg font-bold mb-4">{footer?.legalTitle || "Legal Information"}</h3>
          <ul className="space-y-2">
            {legalLinks.map((link, index) => (
              <li key={index}><a href={link.link} className="hover:text-white transition-colors">{link.name}</a></li>
            ))}
          </ul>
        </div>

        {/* Contact Us */}
        <div className="space-y-4">
          <h3 className="text-white text-lg font-bold mb-4">{footer?.contactTitle || "Contact Us"}</h3>
          <ul className="space-y-2">
            {contact?.email && (
              <li><a href={`mailto:${contact.email}`} className="hover:text-white transition-colors">{contact.email}</a></li>
            )}
            {contact?.phone && (
              <li><a href={`tel:${contact.phone}`} className="hover:text-white transition-colors">{contact.phone}</a></li>
            )}
            {contact?.address && (
              <li className="text-gray-400">{contact.address}</li>
            )}
            <li><a href="/franchise" className="hover:text-white transition-colors">Become a Franchisee</a></li>
          </ul>
        </div>

        {/* We Accept */}
        <div className="space-y-4">
          <h3 className="text-white text-lg font-bold mb-4">{footer?.acceptTitle || "We Accept"}</h3>
          <div className="flex gap-2">
             <div className="w-10 h-6 bg-[#EB001B] rounded flex items-center justify-center text-white text-[8px] font-bold">MC</div>
             <div className="w-10 h-6 bg-[#1a1f71] rounded flex items-center justify-center text-white text-[8px] font-bold">VISA</div>
             <div className="w-10 h-6 bg-[#006fcf] rounded flex items-center justify-center text-white text-[8px] font-bold">AMEX</div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-4 border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        {/* Social Icons */}
        <div className="flex gap-4">
           <a href="#" className="bg-white text-black p-2 rounded-full hover:bg-gray-200 transition-colors">
              <Facebook size={16} />
           </a>
           <a href="#" className="bg-white text-black p-2 rounded-full hover:bg-gray-200 transition-colors">
              <Twitter size={16} />
           </a>
           <a href="#" className="bg-white text-black p-2 rounded-full hover:bg-gray-200 transition-colors">
              <Linkedin size={16} />
           </a>
        </div>
        
        {/* Copyright */}
        <div className="text-xs text-gray-500">
           © {new Date().getFullYear()} {brand?.name || 'MeezTreats'}. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;