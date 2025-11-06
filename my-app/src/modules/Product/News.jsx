import { useState } from "react";
import "../../theme/scss/News.scss";

export function News() {
  const news = [
    {
      title: "Рэй Далио перестал считать наличные «мусором»",
      img: "/news1.png",
    },
    {
      title: "Инвестиции в 5G — необходимое условие экономического развития",
      img: "/news2.png",
    },
    {
      title: "Минфин предложил единый налоговый вычет",
      img: "/news3.png",
    },
    {
      title: "Цифровой рубль: перспективы и риски",
      img: "/news2.png",
    },
    {
      title: "Фондовый рынок: итоги квартала",
      img: "/news1.png",
    },
    {
      title: "Фондовый рынок: итоги квартала",
      img: "/news3.png",
    },
        {
      title: "Цифровой рубль: перспективы и риски",
      img: "/news3.png",
    },
    {
      title: "Фондовый рынок: итоги квартала",
      img: "/news2.png",
    },
    {
      title: "Фондовый рынок: итоги квартала",
      img: "/news1.png",
    },
  ];

  const [page, setPage] = useState(0);
  const perPage = 3;
  const totalPages = Math.ceil(news.length / perPage);
  const visibleNews = news.slice(page * perPage, page * perPage + perPage);

  const handlePrev = () => {
    if (page > 0) setPage(page - 1);
  };

  const handleNext = () => {
    if (page < totalPages - 1) setPage(page + 1);
  };

  return (
    <div className="news">
      <h2 className="news__title">Новости<img className='mark' src="/headerUS.png" alt="" /></h2>

      <div className="news__slider">
        <button className="news__nav" onClick={handlePrev}>‹</button>

        <div className="news__cards">
          {visibleNews.map((item, index) => (
            <div className="news__card" key={index}>
              <img src={item.img} alt={item.title} />
              <h3>{item.title}</h3>
              <a href="NEWS"><button className="news__more">Подробнее</button></a>
            </div>
          ))}
        </div>

        <button className="news__nav" onClick={handleNext}>›</button>
      </div>

      <div className="news__pagination">
        {Array.from({ length: totalPages }).map((_, i) => (
          <span
            key={i}
            className={`news__dot ${i === page ? "active" : ""}`}
            onClick={() => setPage(i)}
          />
        ))}
      </div>
    </div>
  );
}
