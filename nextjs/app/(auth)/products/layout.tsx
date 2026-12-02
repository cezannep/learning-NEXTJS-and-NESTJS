'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useState } from 'react'

const navlinks = [
    { name: "register", href: "/register" },
    { name: "login", href: "/login" },
    { name: "forgot-password", href: "/forgot-password" },
]

const layout = (
    { children }:
    { children: React.ReactNode }
) => {
    const [input, setInput] = useState("")
    const path = usePathname()
    const name = path.split("/")[1];
    return (
        <>
            <div className='p-10 flex gap-10'>{navlinks.map((link) => {
                return (
                    <Link className={name == link.name ? `text-cyan-400 font-bold` : ""} href={link.href} key={link.name}>{link.name.toUpperCase()} </Link>
                );
            })}
            </div >
            <input value={input} onChange={(e) => setInput(e.target.value)} type="text" />
            <div className='p-10'> {children}</div>
        </>


    )
}

export default layout