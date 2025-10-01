"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
//import { useQuery } from "@apollo/client/react";
import { FaSearch, FaArrowRight, FaArrowLeft, FaBook } from "react-icons/fa";
import Footer from "@componets/footer";
import Pricing from "@componets/pricing";
import Services from "@componets/services";
import ContextLayout from "@providers/ContextProvider";
import { useContext } from "react";
// import getBooks from "../Queries/queries";

import Image from "next/image";

export default function Home() {
  //const { loading, error, data } = useQuery(getBooks);
  //const { loading, error, data: queryData } = useQuery(getBooks);

  //console.log(queryData?.books);
  const [books, setBooks] = useState([]);

  // useEffect(() => {
  //     if (queryData?.books) {
  //         setBooks(queryData.books);
  //     }
  // }, [queryData]);

  const { dark } = useContext(ContextLayout);
  // const localBooks = [{ id: 1, name: "Schelock Home", genre: "Scifi", author: "David Bambel" },
  //               {id: 2, name: "Love in the Mist", genre: "Thriller", author: "David Bambel"},
  //               {id: 3, name: "Dawn of Mystery", genre: "Love", author: "Nathaniel Peters"},
  //               { id: 4, name: "Fantastic Beasts and where to find them.", genre: "Love", author: "Jeremy Isreal" },
  //               { id: 5, name: "The wizard of Oz", genre: "Love", author: "Evelyn Nickels" },
  //               { id: 6, name: "Alice and the Tea party", genre: "Love", author: "Alice Schemrt" } ]
  // const books = queryData?.books || [];
  const [currentSlide, setCurrentSlide] = useState(3);
  const [prevSlide, setPrevSlide] = useState(0);
  //const [selectedGenre, setSelectedGenre] = useState(null);
  //console.log(currentSlide);

  const handleNext = () => {
    //currentSlide===books.length-1?3 :currentSlide+3;

    (books.length > prevSlide && books.length <= currentSlide) ||
    books.length === 0
      ? null
      : setCurrentSlide(currentSlide + 3);
    //setCurrentSlide(currentSlide + 3);

    (books.length > prevSlide && books.length <= currentSlide) ||
    books.length === 0
      ? null
      : setPrevSlide(currentSlide);
  };
  // console.log(books.length);

  // console.log(currentSlide);
  // console.log(prevSlide);

  const handlePrev = () => {
    currentSlide === 3 ? null : setCurrentSlide(currentSlide - 3);
    currentSlide === 3 ? null : setPrevSlide(prevSlide - 3);
  };
  return (
    <main className=" flex items-center justify-center flex-col">
      <div className="border-2 border-orange-300 p-1 font-bold rounded-xl max-md:w-2/3 w-1/3 my-8 text-center">
        <h1 className="bg-gradient-to-r from-orange-400 via-orange-300 to-purple-500 bg-clip-text text-transparent">
          Introducing Arcnest Library.
        </h1>
      </div>
      <div className="mt-5 ">
        <h2 className=" text-3xl text-center">
          Discover, Borrow, and Enjoy <br className="block md:hidden" />
          Books Anytime, Anywhere.
        </h2>
      </div>
      <div className="relative flex items-center justify-center  max-lg:w-2/4 lg:w-1/4  my-10">
        <input
          type="search"
          id="search"
          className={`w-full rounded-xl text-gray-800 font-bold px-2 outline-none ${
            dark ? "shadow-md" : "shadow-lg"
          } shadow-gray-300`}
          placeholder="Search for books..."
        />
        <FaSearch
          type="submit"
          className={`${
            dark ? "text-gray-400" : "text-red-400"
          } absolute right-10 cursor-pointer`}
        />
      </div>

      {
        <div className="Bookwrapper flex lg:flex-col w-full gap-10 max-sm:gap-2 max-md:justify-center">
          {/* type 1 */}
          <div className="flex flex-col items-center justify-center  max-lg:w-1/2">
            <h3 className="font-bold text-2xl my-2">Education</h3>
            <div className="flex items-center justify-evenly max-sm:  max-sm:w-full max-md:w-full max-md:h-full max-md:justify-between px-2 md:px-5  w-4/5  max-lg:h-4/5 max-lg:py-4 max-sm:p-4  h-[30vh]">
              <FaArrowLeft
                className={`cursor-pointer ${
                  currentSlide === 3
                    ? "text-gray-400 disabled:"
                    : "text-gray-900"
                }`}
                onClick={handlePrev}
              />
              <div className="flex items-center max-lg:flex-col gap-2 justify-evenly md:gap-5">
                {books.length &&
                  books
                    .filter((book) => book.genre === "Education")
                    .map((info, index) => {
                      const newId = index + 1;
                      return (
                        <div
                          key={newId}
                          className={`${
                            newId <= currentSlide && newId > prevSlide
                              ? "flex"
                              : "hidden"
                          }  flex-col items-center justify-center gap-4  h-48 w-56 max-sm:w-44   bg-gray-100 border-2 border-gray-300 rounded-xl `}
                        >
                          <div className="w-full">
                            <h4
                              className={`${
                                !dark ? "text-orange-500" : "text-gray-800"
                              } w-full text-center  `}
                            >
                              {info.name}
                            </h4>
                          </div>
                          <div>
                            <Link
                              to={"/"}
                              className="bg-blue-600 p-2 rounded-lg hover:bg-blue-800 hover:text-white text-white font-bold"
                            >
                              Checkout
                            </Link>
                          </div>
                        </div>
                      );
                    })}
              </div>
              <FaArrowRight
                className={`cursor-pointer ${
                  books.length <= currentSlide
                    ? "text-gray-400 disabled:"
                    : "text-gray-900"
                }`}
                onClick={handleNext}
              />
            </div>
          </div>
          {/* type 2 */}
          {/* <div className='flex flex-col items-center justify-center  max-lg:w-1/2'>
          <div className='flex items-center justify-evenly max-sm:w-full   max-md:w-full max-md:h-full  max-md:justify-between px-2 md:px-5  w-4/5  max-lg:h-4/5 max-lg:py-4 max-sm:p-4  h-[30vh]'>
            <FaArrowLeft className='cursor-pointer text-gray-400' />
            <div className='flex items-center max-lg:flex-col gap-2 justify-evenly md:gap-5'>
              {data.slice(0,3).map(info => <div key={info.id} className='flex flex-col items-center justify-evenly gap-4 p-14 max-sm:px-10  w-auto  bg-gray-100 border-2 border-gray-300 rounded-xl '>
                <div className='w-full'><h4 className={`${dark ? "text-orange-500" : "text-gray-800"} `}>{info.name}</h4></div>
                <div>
                  <Link to={'/'} className='bg-blue-600 p-2 rounded-lg hover:bg-blue-800 hover:text-white text-white font-bold'>Checkout</Link>
                </div>

              </div>)}
            </div>
            <FaArrowRight className='cursor-pointer' />
          </div>
        </div> */}
          <div className="flex flex-col items-center justify-center  max-lg:w-1/2">
            <h3 className="font-bold text-2xl my-2">Fantasy</h3>
            <div className="flex items-center justify-evenly max-sm:  max-sm:w-full max-md:w-full max-md:h-full max-md:justify-between px-2 md:px-5  w-4/5  max-lg:h-4/5 max-lg:py-4 max-sm:p-4  h-[30vh]">
              <FaArrowLeft
                className={`cursor-pointer ${
                  currentSlide === 3 ? "text-gray-400" : "text-gray-900"
                }`}
                onClick={handlePrev}
              />
              <div className="flex items-center max-lg:flex-col gap-2 justify-evenly md:gap-5">
                {books.length &&
                  books
                    .filter((book) => book.genre === "Fantasy")
                    .map((info, index) => {
                      const newId = index + 1;
                      return (
                        <div
                          key={newId}
                          className={`${
                            newId <= currentSlide && newId > prevSlide
                              ? "flex"
                              : "hidden"
                          }  flex-col items-center justify-center gap-4  h-48 w-56 max-sm:w-44   bg-gray-100 border-2 border-gray-300 rounded-xl `}
                        >
                          <div className="w-full">
                            <h4
                              className={`${
                                !dark ? "text-orange-500" : "text-gray-800"
                              } w-full text-center  `}
                            >
                              {info.name}
                            </h4>
                          </div>
                          <div>
                            <Link
                              to={"/"}
                              className="bg-blue-600 p-2 rounded-lg hover:bg-blue-800 hover:text-white text-white font-bold"
                            >
                              Checkout
                            </Link>
                          </div>
                        </div>
                      );
                    })}
              </div>
              <FaArrowRight
                className={`cursor-pointer ${
                  books.length <= currentSlide
                    ? "text-gray-400"
                    : "text-gray-900"
                }`}
                onClick={handleNext}
              />
            </div>
          </div>
        </div>
      }

      {/* <div className='flex items-center justify-center gap-64 max-sm:gap-2 my-8'>
        <div className='flex flex-col '>
          <div className='flex items-center gap-2 '><FaBook /> <p>Thousands of books available.</p></div>
          <div className='flex items-center gap-2 '><FaBook /> <p>E-books and physical copies.</p></div>
        </div>

        <div className='flex flex-col'>
          <div className='flex items-center gap-2 '><FaBook /> <p>Free Membership.</p></div>
          <div className='flex items-center gap-2 '><FaBook /> <p>Thousands of books available.</p></div>
        </div>

      </div> */}

      <Services />
      <Pricing />
      <Footer />
    </main>
  );
}
