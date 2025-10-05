'use client'
import Link from 'next/link'
import React, { useState } from 'react'
import Image from 'next/image';
import logo from '../../assets/images/logo.jpg'
import { usePathname } from 'next/navigation';
import {  FaFacebook, FaGoogle, FaShoppingCart, FaTwitter } from 'react-icons/fa';
import { signOut, useSession } from 'next-auth/react';
import { FaArrowRightFromBracket, FaArrowRightToBracket } from 'react-icons/fa6';
import { useQuery } from '@tanstack/react-query';
import { CartRes } from '../cart/typescript/cart.interface';

export default function Navbar() {
    const { data } = useQuery<CartRes>({
        queryKey: ['cart'], queryFn: async () => {
            const res = await fetch('/api/getcart');
            const payload = await res.json();
            return payload;
        }
    });
    const { data: session, status } = useSession();

    const [isOpen, setOpen] = useState(true);
    const pathname = usePathname();
    const links = [
        { path: "/wishlist", element: "wishlist" },
        { path: "/cart", element: "cart" },
        { path: "/products", element: "products" },
        { path: "/categories", element: "categories" },
        { path: "/brands", element: "brands" },

    ];
    //  const auths = [
    //     { path: "/auth/login", element: "Login" },
    //     { path: "/auth/register", element: "Register" },

    // ];
    function handleLogout() {

        signOut({ callbackUrl: '/' })
    }
    return (
        <nav className="border-gray-200 dark:bg-gray-900 shadow-2xl">
            <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-2">
                <div className='flex items-center justify-center flex-col'>
                    <Link href="/" className='flex items-center justify-between font-bold text-2xl'>
                        <Image src={logo} className='w-12 h-12' alt="Logo" />
                        fresh cart
                    </Link>
                    <div>
                        {session?.user?.name}
                    </div>
                </div>
                <button onClick={() => setOpen(!isOpen)}
                    data-collapse-toggle="navbar-default"
                    type="button"
                    className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600"
                    aria-controls="navbar-default"
                    aria-expanded="false">
                    <span className="sr-only">Open main menu</span>
                    <svg
                        className="w-5 h-5"
                        aria-hidden="true"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 17 14">
                        <path
                            stroke="currentColor"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M1 1h15M1 7h15M1 13h15" />
                    </svg>
                </button>
                <div className={`w-full md:flex md:w-auto flex-col md:flex-row flex-nowrap items-center justify-between gap-3 ${isOpen ? 'flex' : 'hidden'}`} id="navbar-default">
                    <ul className="font-light flex flex-col items-center justify-center p-4 md:p-0 mt-4 md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 dark:bg-gray-800 md:dark:bg-gray-900 dark:border-gray-700">
                        {links.map((link) => (
                            <li key={link.path}>
                                <Link
                                    href={link.path}
                                    className={`${pathname === link.path && 'active'} text-[0.7rem] font-bold block py-2 px-3 rounded-sm hover:bg-gray-100 md:hover:bg-transparent hover:font-bold md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent`}>
                                    {link.element.toUpperCase()}
                                </Link>
                            </li>
                        ))}
                    </ul>

                </div>
                <div className='me-5 flex items-center justify-center gap-3'>
                    <Link
                        href="/cart"
                        className={`${pathname === "/cart" ? "text-main" : "text-gray-600"} me-3 relative block py-2 px-3 rounded-sm hover:bg-gray-100 md:hover:bg-transparent hover:font-bold md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent`}
                    >
                        <span className='absolute -top-2 -right-2 bg-orange-500 text-white text-xs w-5 h-5 flex justify-center items-center rounded-full'>
                            {data?.numOfCartItems}
                        </span>
                        <FaShoppingCart className="text-2xl me-3" />
                    </Link>
                    <Link
                        href="/auth/facebook"
                        className={`${pathname === "/auth/facebook" ? "text-main" : "text-gray-600"} block py-2 px-3 rounded-sm hover:bg-gray-100 md:hover:bg-transparent hover:font-bold md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent`}
                    >
                        <FaFacebook className="text-xl" />
                    </Link>
                    <Link
                        href="/auth/twitter"
                        className={`${pathname === "/auth/twitter" ? "text-main" : "text-gray-600"} block py-2 px-3 rounded-sm hover:bg-gray-100 md:hover:bg-transparent hover:font-bold md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent`}
                    >
                        <FaTwitter className="text-xl" />
                    </Link>
                    <Link
                        href="/auth/google"
                        className={`${pathname === "/auth/google" ? "text-main" : "text-gray-600"} block py-2 px-3 rounded-sm hover:bg-gray-100 md:hover:bg-transparent hover:font-bold md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent`}
                    >
                        <FaGoogle className="text-xl" />
                    </Link>
                    {status === "unauthenticated" ? <Link
                        href="/auth/login"
                        className={`relative block py-2 px-3 rounded-sm hover:bg-gray-100 md:hover:bg-transparent hover:font-bold md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent`}
                    >
                   <span className='absolute -top-2 -right-1 bg-orange-500text-main font-light text-[0.4rem]'>Login</span> 
                    <FaArrowRightToBracket className="text-xl" />
                    </Link> :

      <div className='relative'>                      
           <span className='absolute -top-2 -right-1 bg-orange-500text-main font-light text-[0.4rem]'>Logout</span> 
          <FaArrowRightFromBracket className="text-xl block py-2 px-3 rounded-sm hover:bg-gray-100 md:hover:bg-transparent hover:font-bold md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent" 
                        onClick={handleLogout} /></div>
                    }
                </div>
            </div>
        </nav>
    )
}
