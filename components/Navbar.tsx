"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useParams } from "next/navigation";
import { Menu, X, Globe } from "lucide-react";

import { cn } from "@/lib/utils";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const destinations = [
  {
    name: "Kenya",
    href: "/destinations/kenya",
    description: "Maasai Mara, Tsavo, Lake Nakuru, Amboseli",
  },
  {
    name: "Tanzania",
    href: "/destinations/tanzania",
    description: "Serengeti, Ngorongoro, Tarangire",
  },
  {
    name: "Rwanda",
    href: "/destinations/rwanda",
    description: "Volcanoes National Park",
  },
  {
    name: "Uganda",
    href: "/destinations/uganda",
    description: "Bwindi Impenetrable National Park",
  },
  {
    name: "Zanzibar",
    href: "/destinations/zanzibar",
    description: "Stone Town, Zanzibar Beaches",
  },
];

const services = [
  {
    name: "Family Adventures",
    href: "/services/family",
    description: "Educational wildlife encounters for all ages",
  },
  {
    name: "Romantic Escapes",
    href: "/services/romantic",
    description: "Honeymoon and couples packages",
  },
  {
    name: "Luxury Adventures",
    href: "/services/luxury",
    description: "Premium camps and exclusive access",
  },
  {
    name: "Group Expeditions",
    href: "/services/group",
    description: "Perfect for friends and corporate retreats",
  },
];

export function Navbar() {
  const pathname = usePathname();
  const params = useParams();
  const locale = params.locale as string;
  const [isOpen, setIsOpen] = React.useState(false);

  // Fallback navigation labels
  const navLabels = {
    home: locale === 'es' ? 'Inicio' : 'Home',
    destinations: locale === 'es' ? 'Destinos' : 'Destinations',
    services: locale === 'es' ? 'Servicios' : 'Services',
    about: locale === 'es' ? 'Acerca de' : 'About',
    contact: locale === 'es' ? 'Contacto' : 'Contact',
  };

  const toggleLocale = () => {
    const newLocale = locale === 'en' ? 'es' : 'en';
    const newPath = pathname.replace(`/${locale}`, `/${newLocale}`);
    window.location.href = newPath;
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-white/95 backdrop-blur-sm shadow-sm">
      <div className="container flex h-20 max-w-screen-xl items-center justify-between">
        {/* Logo */}
        <div className="flex">
          <Link href={`/${locale}`} className="flex items-center space-x-3">
            <div className="h-12 w-12 bg-amber-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xl">PA</span>
            </div>
            <span className="hidden font-bold sm:inline-block text-lg text-amber-800">
              Por Africa Safaris
            </span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <NavigationMenu className="hidden md:flex">
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuLink asChild>
                <Link
                  href={`/${locale}`}
                  className={cn(
                    navigationMenuTriggerStyle(),
                    "hover:bg-amber-50 hover:text-amber-700",
                    pathname === `/${locale}` && "bg-amber-100 text-amber-800 font-semibold"
                  )}
                >
                  {navLabels.home}
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuTrigger
                className={cn(
                  "hover:bg-amber-50 hover:text-amber-700",
                  pathname.startsWith(`/${locale}/destinations`) && "bg-amber-100 text-amber-800 font-semibold"
                )}
              >
                {navLabels.destinations}
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <div className="grid gap-3 p-6 md:w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr]">
                  <div className="row-span-3">
                    <NavigationMenuLink asChild>
                      <Link
                        className="flex h-full w-full select-none flex-col justify-end rounded-md bg-gradient-to-b from-amber-500/20 to-amber-700/20 p-6 no-underline outline-none focus:shadow-md"
                        href={`/${locale}/destinations`}
                      >
                        <div className="mb-2 mt-4 text-lg font-medium">
                          All Destinations
                        </div>
                        <p className="text-sm leading-tight text-muted-foreground">
                          Discover Africa's most incredible places across Eastern Africa.
                        </p>
                      </Link>
                    </NavigationMenuLink>
                  </div>
                  {destinations.map((destination) => (
                    <ListItem
                      key={destination.name}
                      title={destination.name}
                      href={`/${locale}${destination.href}`}
                    >
                      {destination.description}
                    </ListItem>
                  ))}
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuTrigger
                className={cn(
                  "hover:bg-amber-50 hover:text-amber-700",
                  pathname.startsWith(`/${locale}/services`) && "bg-amber-100 text-amber-800 font-semibold"
                )}
              >
                {navLabels.services}
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid gap-3 p-6 md:w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr]">
                  <li className="row-span-3">
                    <NavigationMenuLink asChild>
                      <Link
                        className="flex h-full w-full select-none flex-col justify-end rounded-md bg-gradient-to-b from-amber-500/20 to-amber-700/20 p-6 no-underline outline-none focus:shadow-md"
                        href={`/${locale}/services`}
                      >
                        <div className="mb-2 mt-4 text-lg font-medium">
                          All Services
                        </div>
                        <p className="text-sm leading-tight text-muted-foreground">
                          From family adventures to luxury safaris, we craft unforgettable experiences.
                        </p>
                      </Link>
                    </NavigationMenuLink>
                  </li>
                  {services.map((service) => (
                    <ListItem
                      key={service.name}
                      title={service.name}
                      href={`/${locale}${service.href}`}
                    >
                      {service.description}
                    </ListItem>
                  ))}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuLink asChild>
                <Link
                  href={`/${locale}/about`}
                  className={cn(
                    navigationMenuTriggerStyle(),
                    "hover:bg-amber-50 hover:text-amber-700",
                    pathname === `/${locale}/about` && "bg-amber-100 text-amber-800 font-semibold"
                  )}
                >
                  {navLabels.about}
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuLink asChild>
                <Link
                  href={`/${locale}/contact`}
                  className={cn(
                    navigationMenuTriggerStyle(),
                    "hover:bg-amber-50 hover:text-amber-700",
                    pathname === `/${locale}/contact` && "bg-amber-100 text-amber-800 font-semibold"
                  )}
                >
                  {navLabels.contact}
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>

        {/* Language Toggle and Mobile Menu */}
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleLocale}
            className="hidden sm:flex items-center gap-2 hover:bg-amber-50"
          >
            <Globe className="h-4 w-4" />
            {locale === 'en' ? 'ES' : 'EN'}
          </Button>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                className="px-0 text-base hover:bg-transparent focus-visible:bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 md:hidden"
              >
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-full h-full max-w-none">
              <SheetHeader>
                <SheetTitle className="text-left">
                  <Link
                    href={`/${locale}`}
                    className="flex items-center space-x-2"
                    onClick={() => setIsOpen(false)}
                  >
                    <div className="h-8 w-8 bg-amber-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-sm">PA</span>
                    </div>
                    <span>Por Africa Safaris</span>
                  </Link>
                </SheetTitle>
                <SheetDescription className="text-left">
                  East Africa's premier bilingual safari operator
                </SheetDescription>
              </SheetHeader>
              <div className="my-4 h-[calc(100vh-8rem)] pb-10 px-6">
                <div className="flex flex-col space-y-4">
                  <Link
                    href={`/${locale}`}
                    className={cn(
                      "text-foreground/70 hover:text-foreground rounded-md px-3 py-2 hover:bg-amber-50",
                      pathname === `/${locale}` && "text-amber-800 bg-amber-100 font-semibold"
                    )}
                    onClick={() => setIsOpen(false)}
                  >
                    {navLabels.home}
                  </Link>
                  <Link
                    href={`/${locale}/destinations`}
                    className={cn(
                      "text-foreground/70 hover:text-foreground rounded-md px-3 py-2 hover:bg-amber-50",
                      pathname.startsWith(`/${locale}/destinations`) && "text-amber-800 bg-amber-100 font-semibold"
                    )}
                    onClick={() => setIsOpen(false)}
                  >
                    {navLabels.destinations}
                  </Link>
                  <Link
                    href={`/${locale}/services`}
                    className={cn(
                      "text-foreground/70 hover:text-foreground rounded-md px-3 py-2 hover:bg-amber-50",
                      pathname.startsWith(`/${locale}/services`) && "text-amber-800 bg-amber-100 font-semibold"
                    )}
                    onClick={() => setIsOpen(false)}
                  >
                    {navLabels.services}
                  </Link>
                  <Link
                    href={`/${locale}/about`}
                    className={cn(
                      "text-foreground/70 hover:text-foreground rounded-md px-3 py-2 hover:bg-amber-50",
                      pathname === `/${locale}/about` && "text-amber-800 bg-amber-100 font-semibold"
                    )}
                    onClick={() => setIsOpen(false)}
                  >
                    {navLabels.about}
                  </Link>
                  <Link
                    href={`/${locale}/contact`}
                    className={cn(
                      "text-foreground/70 hover:text-foreground rounded-md px-3 py-2 hover:bg-amber-50",
                      pathname === `/${locale}/contact` && "text-amber-800 bg-amber-100 font-semibold"
                    )}
                    onClick={() => setIsOpen(false)}
                  >
                    {navLabels.contact}
                  </Link>
                  <Button
                    variant="ghost"
                    onClick={() => {
                      toggleLocale();
                      setIsOpen(false);
                    }}
                    className="justify-start px-3 py-2 hover:bg-amber-50"
                  >
                    <Globe className="h-4 w-4 mr-2" />
                    {locale === 'en' ? 'Español' : 'English'}
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

const ListItem = React.forwardRef<
  React.ElementRef<typeof Link>,
  React.ComponentPropsWithoutRef<typeof Link> & { title: string }
>(({ className, title, children, href, ...props }, ref) => {
  return (
    <NavigationMenuLink asChild>
      <Link
        ref={ref}
        href={href}
        className={cn(
          "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-amber-50 hover:text-amber-700 focus:bg-amber-100 focus:text-amber-800",
          className
        )}
        {...props}
      >
        <div className="text-sm font-medium leading-none">{title}</div>
        <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
          {children}
        </p>
      </Link>
    </NavigationMenuLink>
  );
});
ListItem.displayName = "ListItem";