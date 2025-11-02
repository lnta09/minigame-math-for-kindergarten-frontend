'use client';
import Link from 'next/link';
import React from 'react';

export default function EndgamePage() {
    return (
        <div className='flex flex-col items-center md:p-5'>
            <div className="bg-stone-100 md:p-5 md:w-5/6 md:rounded-3xl shadow-xl/30 flex flex-col items-center">
                <div className="flex flex-row items-center justify-center">
                    <img
                        className="md:size-30"
                        src="https://img.icons8.com/?size=96&id=yHeF9urVx2aM&format=png"
                    />
                </div>
                <div className='md:my-5 text-red-600 text-2xl'>Congratulate</div>
                <div className='flex flex-row items-center md:mt-10'>
                    <img
                        className="md:size-20"
                        src="https://img.icons8.com/?size=96&id=uIdTRQRhrqmA&format=png"
                    />
                    <img
                        className="md:size-20"
                        src="https://img.icons8.com/?size=96&id=uIdTRQRhrqmA&format=png"
                    />
                </div>
                <div className='text-black md:my-5'>
                    Point reward
                </div>
                <Link href="/level" className='bg-green-400 text-white md:mt-5 md:py-3 md:rounded-xl hover:scale-105 transition-transform duration-300 ease-in-out text-center md:w-5/6'>
                    Quay về bản đồ
                </Link>
                <Link href="/stage" className='bg-white text-black md:mt-2 md:py-3 md:rounded-xl hover:scale-105 transition-transform duration-300 ease-in-out text-center md:w-5/6'>
                    Chơi lại
                </Link>
            </div>
        </div>
    );
}