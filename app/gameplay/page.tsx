import next from "next";
import Link from 'next/link';

export default function GameplayPage() {
  return (
    <div className="flex flex-col items-center md:py-10">
        <div className="flex flex-row items-center md:w-5/6 md:mb-5 justify-between">
            <Link href="/stage"
                className="text-black text-center bg-stone-100 md:p-2 md:rounded-lg shadow-xl/30 hover:scale-110">
                🔙 Thoát
            </Link>
            <div className="flex flex-row items-center md:space-x-6 fixed md:right-1/12">
                <div className="flex flex-row items-center">
                    <img
                        src="https://img.icons8.com/?size=160&id=dKjAZULRJlO7&format=png"
                        className="md:size-8"
                    />
                    <img
                        src="https://img.icons8.com/?size=160&id=dKjAZULRJlO7&format=png"
                        className="md:size-8"
                    />
                    <img
                        src="https://img.icons8.com/?size=160&id=G3rOvlDYR75Z&format=png"
                        className="md:size-8"
                    />
                </div>
                <div className="flex flex-row items-center bg-gradient-to-br from-yellow-400 via-yellow-500 to-yellow-600 text-black md:rounded-xl shadow-xl/30 md:py-1 md:px-3 md:space-x-2">
                    <img
                        src="https://img.icons8.com/?size=96&id=uIdTRQRhrqmA&format=png"
                        className="md:size-8 "
                    />
                    <div className="text-white">0</div>
                </div>
            </div>
        </div>
        <div className="bg-stone-100 md:p-5 md:w-5/6 md:rounded-3xl shadow-xl/30 flex flex-col items-center">
            <div className="flex flex-row items-center text-black w-full justify-between">
                <div>Câu {} 1/5</div>
                <div>Progress %</div>
            </div>
            <div className="flex flex-row md:mt-5 border border-black h-4 w-full rounded-xl">
                <div className="w-1/5 h-full bg-black rounded-xl"></div>
            </div>
        </div>
        <div className="bg-stone-100 md:p-2 md:w-3/6 md:rounded-3xl shadow-xl/30 flex flex-row items-center justify-center md:space-x-3 md:my-10">
            <div className="flex items-center justify-center md:size-13 rounded-full shadow-xl/20 border-3 border-white bg-gradient-to-r from-orange-300 via-yellow-500 to-orange-400">
                <img
                    className="md:size-11"
                    src="https://img.icons8.com/?size=160&id=7uJob2d9mFBS&format=png"
                    alt="avata"
                />
            </div>
            <div className="text-black">
                Slogan
            </div>
        </div>
        <div className="bg-stone-100 md:p-2 md:w-5/6 md:rounded-3xl shadow-xl/30 flex flex-col items-center md:space-x-3">
            <div className="md:rounded-3xl md:w-9/10 bg-gradient-to-r from-cyan-100 via-green-100 to-purple-100 md:py-7 flex flex-col items-center justify-center text-black md:space-x-4 md:my-5">
                <div className="flex flex-row items-center justify-center">
                    <img
                        src="https://img.icons8.com/?size=96&id=jp8ggpqbevoU&format=png"
                        className="md:size-15"
                    />
                </div>
                <div>
                    description question
                </div>
            </div>
            <div className="text-black md:my-5">
                Question
            </div>
            <div className="md:my-5 flex flex-row items-center justify-around md:flex-wrap text-black md:w-9/10">
                <div className="border w-9/20 md:py-5 text-center md:px-2 rounded-xl hover:scale-105 shadow-lg md:mb-8 bg-green-100">
                    Ans 1 {} ✅
                </div>
                <div className="border w-9/20 bg-white md:py-5 text-center md:px-2 rounded-xl hover:scale-105 shadow-lg md:mb-8">
                    Ans 2
                </div>
                <div className="border w-9/20 bg-white md:py-5 text-center md:px-2 rounded-xl hover:scale-105 shadow-lg md:mb-8">
                    Ans 2
                </div>
                <div className="border w-9/20 bg-white md:py-5 text-center md:px-2 rounded-xl hover:scale-105 shadow-lg md:mb-8">
                    Ans 2
                </div>
            </div>
            <div className="md:rounded-xl md:w-9/10 bg-red-200 md:py-7 flex flex-col items-center justify-center text-red-800 md:mb-8">
                Alert
            </div>
        </div>
        <div>
            <button className="cursor-pointer" >
                <div className='text-white md:mt-10 md:px-10 md:py-3 md:rounded-3xl shadow-xl hover:scale-105 transition-transform duration-300 ease-in-out text-center bg-gradient-to-r from-purple-600 via-pink-600 to-red-500'>
                    Câu tiếp theo ➡️
                </div>
            </button>
        </div>
    </div>
  );
}