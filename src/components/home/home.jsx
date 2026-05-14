import React from 'react'
import { Link } from 'react-router-dom';

export default function Home() {
    return (
        <div className="mx-auto w-full max-w-7xl">
            <aside className="relative overflow-hidden text-black rounded-lg sm:mx-16 mx-2 sm:py-16">
                <div className="relative z-10 max-w-screen-xl px-4  pb-20 pt-10 sm:py-24 mx-auto sm:px-6 lg:px-8">
                    <div className="max-w-xl sm:mt-1 mt-80 space-y-8 text-center sm:text-right sm:ml-auto">
                        <h2 className="text-4xl font-bold sm:text-5xl">
                            Mehul Gupta
                            <span className="hidden sm:block text-2xl">Code with muscles</span>
                        </h2>

                        <Link
                            className="inline-flex text-white items-center px-6 py-3 font-medium bg-orange-700 rounded-lg hover:opacity-75"
                            to="/"
                        >
                            <svg
                                fill="white"
                                width="24"
                                height="24"
                                xmlns="http://www.w3.org/2000/svg"
                                fillRule="evenodd"
                                clipRule="evenodd"
                            >
                                <path d="M10 2c.828 0 1.5.672 1.5 1.5V9h5.5c.828 0 1.5.672 1.5 1.5S17.828 12 17 12h-5.5v5.5c0 .828-.672 1.5-1.5 1.5S8.5 18.328 8.5 17.5V12H3c-.828 0-1.5-.672-1.5-1.5S2.172 9 3 9h5.5V3.5C8.5 2.672 9.172 2 10 2z" />
                            </svg>
                            &nbsp; Know more
                        </Link>
                    </div>
                </div>

                <div className="absolute inset-0 w-full sm:my-20 sm:pt-1 pt-12 h-full ">
                    <img className="w-110" src="https://d2lk14jtvqry1q.cloudfront.net/media/large_Guru_Gobind_Singh_Indraprastha_University_Delhi_GGSIPU_Delhi_6efb53ff2d_3a5956657d.png" alt="image1" />
                </div>
            </aside>

            <div className="grid  place-items-center sm:mt-20">
                <img className="sm:w-96 w-48" src="https://media1.tenor.com/m/uwdvcjTWrVMAAAAC/coding-boy-coding.gif" alt="image2" />
            </div>

            <h1 className="text-center text-2xl sm:text-3xl py-10 font-medium">✦Lets see the complete project✦</h1>
        </div>
    );
}