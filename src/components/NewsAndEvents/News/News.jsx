import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import NewsCard from "./NewsCard";

const News = () => {
  const newsData = [
    {
      id: 0,
      img: "/src/assets/img/news1.jpg",
      desc: "Toyota touts internal combustion engine potential, even in EV age",
    },
    {
      id: 1,
      img: "/src/assets/img/news2.jpg",
      desc: "BMW Group India clocks best-ever annual sales in 2023, leads luxury electric car segment",
    },
    {
      id: 2,
      img: "/src/assets/img/news3.jpg",
      desc: "MG Astor 2024 launched in India, price starts at Rs 9.98 lakh",
    },
    {
      id: 3,
      img: "/src/assets/img/news4.jpg",
      desc: "Kia Sonet facelift launched in India at Rs 7.99 lakh, Tata Nexon & Maruti Suzuki Brezza rival",
    },
    {
      id: 4,
      img: "/src/assets/img/news5.jpg",
      desc: "First Shift: New-vehicle inventory reaches 3-year high",
    },
    {
      id: 5,
      img: "/src/assets/img/news6.jpg",
      desc: "JLR India sales rise 74% in Q3 on robust demand for Range Rover, Range Rover Velar, Defender",
    },
  ];

  const settings = {
    dots: false,
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    pauseOnHover: true,
    arrows: false,
    responsive: [
      {
        breakpoint: 1023,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          initialSlide: 2,
        },
      },
    ],
  };
  return (
    <div className=" container my-10">
      <h1 className=" font-bold text-4xl text-center">
        <span className="text-primary">News and Media</span>
      </h1>

      <p className=" text-center">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Libero,
        laborum!
      </p>

      <div className=" mt-8">
        <Slider {...settings}>
          {newsData.map((item) => (
            <NewsCard key={item.id} img={item.img} desc={item.desc} />
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default News;
{/*}

return (
    <div className="container my-10">
      <div>
        <h1 className=" font-bold text-4xl text-center">
          Our <span className=" text-primary">Mission</span>
        </h1>
      </div>

      <div className=" flex flex-col justify-center md:flex-row items-center gap-5 mt-8">
        <div className="w-full md:w-2/4">
          <img className=" rounded-lg" src={img} alt="img" />
        </div>

      
        <div className="w-full md:w-2/4 space-y-4">
          <h1 className=" font-bold text-primary text-xl lg:text-3xl">
            To create a community where every journey is extraordinary.
          </h1>
          <h2 className=" font-semibold text-lg lg:text-2xl">
            Empower individuals to achieve sustainable mobility solutions and
            inspire a positive impact on the environment.
          </h2>
          <p className=" text-sm lg:text-base">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Modi,
            quisquam!
          </p>
          <p className=" text-sm lg:text-base">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Adipisci
            maiores obcaecati est natus fugiat officiis, iste ut harum
            consequatur laboriosam praesentium non velit perferendis
            perspiciatis temporibus, error nemo itaque autem.
          </p>
        </div>
      </div>
    </div>
  );

  */}