import { useState, useEffect } from "react";
import "../../theme/scss/OurTeam.scss";

export function OurTeam() {
  const team = [
    { name: "Ержан Мусин", role: "CEO", img: "/team1.png" },
    { name: "Олжас Укенов", role: "CFO", img: "/team2.png" },
    { name: "Алия Касымова", role: "CMO", img: "/team1.png" },
    { name: "Иван Петров", role: "CTO", img: "/team2.png" },
    { name: "Мария Ли", role: "HR", img: "/team1.png" },
    { name: "Нурлан Садыков", role: "COO", img: "/team2.png" },
  ];

  const [startIndex, setStartIndex] = useState(0);
  const visibleCards = team.slice(startIndex, startIndex + 3);

  const handlePrev = () => {
    if (startIndex > 0) setStartIndex(startIndex - 1);
  };

  const handleNext = () => {
    if (startIndex < team.length - 3) {
      setStartIndex(startIndex + 1);
    } else {
      setStartIndex(0); 
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 5000); 

    return () => clearInterval(interval); 
  }, [startIndex]);

  return (
    <div className="team">
      <h2 id="team"className="team__title">
        Наша команда <img className="mark" src="/headerUS.png" alt="" />
      </h2>
      <p className="team__description">
        Каждый сотрудник — ценный актив. Мы создаём условия, в которых раскрывается потенциал и достигается максимальный результат.
      </p>

      <div className="team__slider">
        {/* <button onClick={handlePrev} className="team__nav team__nav--left">←</button> */}

        <div className="team__cards">
          {visibleCards.map((member, index) => (
            <div className="team__card" key={index}>
              <img src={member.img} alt={member.name} />
              <h3>{member.name}</h3>
              <p>{member.role}</p>
            </div>
          ))}
        </div>

        {/* <button onClick={handleNext} className="team__nav team__nav--right">→</button> */}
      </div>

      <div className="team__line">
        <img src="/line3.png" alt="" />
      </div>
    </div>
  );
}
