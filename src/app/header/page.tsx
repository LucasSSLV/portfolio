"use client";
import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Header() {
    const pathname = usePathname();

    return (
        <>
            <div className="mx-auto border-b-2 flex justify-center items-center 
    backdrop-blur-md w-3xl h-20 
    rounded-br-full rounded-bl-full">
                <div className="flex justify-between w-3x gap-20 
       space-x-4 text-5xl font-bold ">
                    {pathname === '/projects' ? (
                        <Link className='text-blue-900 
        hover:scale-110 duration-200'
                            href="/home">Home</Link>
                    ) : (
                        <Link className='text-blue-900 
        hover:scale-110 duration-200'
                            href="/projects">Projetos</Link>
                    )}
                    {pathname === '/contact' ? (
                        <Link className='text-blue-900 
        hover:scale-110 duration-200'
                            href="/home">Home</Link>
                    ) : (
                        <Link className='text-blue-900 
        hover:scale-110 duration-200'
                            href="/contact">Contato</Link>
                    )}
                </div>
            </div>
        </>
    );
}
