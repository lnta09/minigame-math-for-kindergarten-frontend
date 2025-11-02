'use client';
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function StagePage() {
    return (
        <div className='flex flex-col items-center md:py-10'>
            <div className="bg-stone-100 md:p-5 md:w-5/6 md:rounded-3xl shadow-xl/30 flex flex-row justify-between">
                <div className="flex flex-row items-center">
                    <div className="flex items-center justify-center md:size-17 rounded-full shadow-xl/20 border-4 border-white bg-gradient-to-r from-orange-300 via-yellow-500 to-orange-400">
                        <img
                            className="md:size-13"
                            src="https://img.icons8.com/?size=160&id=7uJob2d9mFBS&format=png"
                            alt="avata"
                        />
                    </div>
                    <div className="text-black md:ml-4">
                        <div className="text-blue-500 font-semibold">
                            Player
                        </div>
                        <div>
                            Grade
                        </div>
                    </div>
                </div>
                <div className='flex flex-row items-center'>
                    <div className='text-black flex flex-row items-center'>
                        <img
                            className="md:size-6"
                            src="https://img.icons8.com/?size=96&id=V4c6yYlvXtzy&format=png"
                            alt="heart"
                        />
                        <div>x3</div>
                    </div>
                    <div className='md:ml-5 text-black flex flex-row items-center'>
                        <img
                            className="md:size-6"
                            src="https://img.icons8.com/?size=96&id=bSBJ7165l9Vr&format=png"
                            alt="star"
                        />
                        <div>0/3</div>
                    </div>
                    <div className='md:ml-5 bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-500 flex flex-row items-center justify-center md:px-3 md:py-1 rounded-xl'>
                        <img
                            className="md:size-7"
                            src="https://img.icons8.com/?size=120&id=mgVqPd6WosHu&format=png"
                            alt="achievement"
                        />
                        <div className='md:ml-2'>0</div>
                    </div>
                </div>
            </div>
            <div className="md:mt-10 bg-stone-100 md:w-5/6 md:rounded-3xl shadow-xl/30">
                <div className="bg-pink-400 md:rounded-t-3xl md:p-5">
                    <div className='text-black bg-stone-100 md:p-2 md:w-25 md:rounded-xl shadow-xl flex justify-center'>
                        Level: {}
                    </div>

                    <div className='flex flex-row items-center justify-center md:my-15 animate-bounce'>
                        <img
                            className="md:size-30 md:scale-x-[-1]"
                            src="https://img.icons8.com/?size=96&id=NZ8kvzWb7v6Q&format=png"
                        />
                        <img
                            className="md:size-30"
                            src="https://img.icons8.com/?size=160&id=101720&format=png"
                        />
                        <img
                            className="md:size-30"
                            src="https://img.icons8.com/?size=160&id=5D9pEp4pIsyN&format=png"
                        />
                    </div>
                </div>
                <div className='bg-stone-100 rounded-b-3xl md:p-10'>
                    <div className='text-purple-700 md:leading-10'>
                        Cuộc đua 12 con giáp<br></br>
                        <span className='text-black'>Nhân vật chính: </span>12 Con Giáp
                    </div>
                    <div className='bg-cyan-50 text-black md:m-4 md:p-3 md:rounded-2xl'>
                        📖 <span className='font-semibold'>Câu Chuyện:</span><br></br>
                        Ngọc Hoàng tổ chức cuộc đua để chọn 12 con vật đại diện cho 12 năm. Các con vật cần qua sông và vượt thử thách toán học để về đích!<br></br>
                        <div className='md:mt-2'>🎯 <span className='font-semibold'>Nhiệm vụ:</span> Giải các bài toán đếm số và cộng trừ đơn giản để giúp các con vật qua sông.</div>
                    </div>
                    <div className='text-black md:mt-15'>
                        Thành tích:
                    </div>
                    <div className='flex flex-row item-center md:mt-2 md:space-x-2'>
                        <div className='bg-stone-200 md:p-5 rounded-2xl'>
                            <img
                                className="md:size-10 animate-pulse"
                                src="https://img.icons8.com/?size=100&id=104&format=png"
                            />
                        </div>
                        <div className='bg-stone-200 md:p-5 rounded-2xl'>
                            <img
                                className="md:size-10 animate-pulse"
                                src="https://img.icons8.com/?size=100&id=104&format=png"
                            />
                        </div>
                        <div className='bg-stone-200 md:p-5 rounded-2xl'>
                            <img
                                className="md:size-10 animate-pulse"
                                src="https://img.icons8.com/?size=100&id=104&format=png"
                            />
                        </div>
                    </div>
                    <div>
                        <Link href="/gameplay">
                            <div className='bg-pink-600 text-white md:mt-10 md:px-10 md:py-3 md:rounded-xl shadow-xl hover:scale-105 transition-transform duration-300 ease-in-out text-center'>
                                Bắt đầu phiêu lưu 🥇🥈🥉
                            </div>
                        </Link>
                    </div>
                </div>
            </div>
            <div className='md:mt-10 bg-stone-100 md:py-6 md:w-5/6 md:rounded-3xl shadow-xl/30'>
                <div className='text-black md:text-center text-purple-700 md:mb-5'>Cách chơi</div>
                <div className='flex flex-row text-black justify-around'>
                    <div className='flex flex-col items-center'>
                        <img
                            className="md:size-10 md:my-3"
                            src="https://img.icons8.com/?size=96&id=V4c6yYlvXtzy&format=png"
                            alt=""
                        />
                        <div>Bạn có 3 mạng</div>
                        <div>Trả lời sai mất 1 mạng</div>
                    </div>
                    <div className='flex flex-col items-center'>
                        <img
                            className="md:size-10 md:my-3"
                            src="https://img.icons8.com/?size=96&id=bSBJ7165l9Vr&format=png"
                            alt=""
                        />
                        <div>Thu thập sao</div>
                        <div>Đạt điểm cao để nhận sao</div>
                    </div>
                    <div className='flex flex-col items-center'>
                        <img
                            className="md:size-10 md:my-3"
                            src="https://img.icons8.com/?size=120&id=mgVqPd6WosHu&format=png"
                            alt=""
                        />
                        <div>Hoàn thành câu chuyện</div>
                        <div>Giải hết bài để chiến thắng</div>
                    </div>
                </div>
            </div>
            <Link href="/level">
                <button className='md:mt-10 bg-stone-100 md:py-3 md:w-60 md:rounded-3xl shadow-xl/30 text-black text-center hover:bg-white hover:scale-105 transition-transform ease-in-out cursor-pointer'>
                    🔙 Chọn trò chơi khác
                </button>
            </Link>
        </div>
    );
}