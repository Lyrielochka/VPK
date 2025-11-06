import '../../theme/scss/AboutUS.scss';

export function AboutUs() {
  return (
    <section id='about' className="aboutUs">
      <div className="aboutUs__header">
        <h2 className="aboutUs__title">О нас<img className='mark' src="/headerUS.png" alt="" /></h2>
      </div>

      <div className="aboutUs__content">
        <div className="aboutUs__image">
          <img src="/aus.png" alt="О нас" />
        </div>

        <div className="aboutUs__text">
          <p>
            Наша Команда успешно осуществляет деятельность на нескольких рынках инвестиций. Богатство выбора инструментов
            этих рынков позволяет Нам успешно сохранять и преумножать капитал клиентов.
          </p>
          <p>
            Вступить в партнерство с Fonte могут как профессиональные инвестора, так и частные лица, только начинающие
            открывать для себя новые перспективы. Наша юрисдикция - Международный финансовый центр «Астана» (МФЦА).
            Комфортные налоговые условия и регуляторные политики обеспечивают необходимые свободы и преимущества для
            достижения целей инвестиций.
          </p>
          <p>
            В партнерстве с Fonte Capital LTD, инвесторы имеют возможность воспользоваться не только проверенными
            стратегиями, но и смогут совместно разработать персональные инвестиционные решения.
          </p>
        </div>
      </div>

      <div className="aboutUs__line">
        <img src="/line.png" alt="" />
      </div>
    </section>
  );
}
