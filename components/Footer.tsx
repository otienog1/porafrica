"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter } from "lucide-react";

export function Footer() {
  const params = useParams();
  const locale = params.locale as string;

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="h-10 w-10 bg-amber-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">PA</span>
              </div>
              <span className="text-xl font-bold text-amber-400">
                Por Africa Safaris
              </span>
            </div>
            <p className="text-gray-300 text-sm">
              East Africa's premier bilingual safari specialist, connecting adventurers
              with the continent's most spectacular wildlife experiences since 2008.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-amber-400 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-amber-400 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-amber-400 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-amber-400 mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href={`/${locale}/destinations`}
                  className="text-gray-300 hover:text-amber-400 transition-colors text-sm"
                >
                  Destinations
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/services`}
                  className="text-gray-300 hover:text-amber-400 transition-colors text-sm"
                >
                  Safari Packages
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/about`}
                  className="text-gray-300 hover:text-amber-400 transition-colors text-sm"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/contact`}
                  className="text-gray-300 hover:text-amber-400 transition-colors text-sm"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Destinations */}
          <div>
            <h3 className="font-semibold text-amber-400 mb-4">Destinations</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href={`/${locale}/destinations/kenya`}
                  className="text-gray-300 hover:text-amber-400 transition-colors text-sm"
                >
                  Kenya
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/destinations/tanzania`}
                  className="text-gray-300 hover:text-amber-400 transition-colors text-sm"
                >
                  Tanzania
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/destinations/rwanda`}
                  className="text-gray-300 hover:text-amber-400 transition-colors text-sm"
                >
                  Rwanda
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/destinations/uganda`}
                  className="text-gray-300 hover:text-amber-400 transition-colors text-sm"
                >
                  Uganda
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/destinations/zanzibar`}
                  className="text-gray-300 hover:text-amber-400 transition-colors text-sm"
                >
                  Zanzibar
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-amber-400 mb-4">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-amber-400" />
                <span className="text-gray-300 text-sm">+254 722 708 513</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-amber-400" />
                <span className="text-gray-300 text-sm">info@porafricasafaris.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-amber-400" />
                <span className="text-gray-300 text-sm">spanish@porafricasafaris.com</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="h-4 w-4 text-amber-400 mt-0.5" />
                <span className="text-gray-300 text-sm">
                  P.O BOX 51773 – 00200<br />
                  Nairobi, Kenya
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2024 Por Africa Safaris. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link
                href={`/${locale}/privacy`}
                className="text-gray-400 hover:text-amber-400 transition-colors text-sm"
              >
                Privacy Policy
              </Link>
              <Link
                href={`/${locale}/terms`}
                className="text-gray-400 hover:text-amber-400 transition-colors text-sm"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}