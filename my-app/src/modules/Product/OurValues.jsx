import "../../theme/scss/OurValues.scss"

export function OurValues () {


    return (
        <div className="wrapperValues">
            <h2 className="wrapperValues__title">Наши ценности<img className='mark' src="/headerUS.png" alt="" /></h2>
                <div className="wrapperValues__container">
                    <div className="wrapperValues__card">
                        <div className="kart"><img src="/card1.png" alt="" /></div>
                        <div className="txt">
                            <h2>Стабильность</h2>
                            <p >Сохранность капитала клиентов <br/> приоритетнее доходности - каждое <br/> решение взвешено, обдумано и оценено.</p>
                        </div>
                    </div>
                    <div className="wrapperValues__card">
                        <div className="kart"><img src="/card2.png" alt="" /></div>
                        <div className="txt">
                            <h2>Устойчивость</h2>
                            <p>Устойчивое развитие — основа нашей бизнес-модели. <br/> Начиная с поиска и оценки предоставившихся <br/> возможностей для бизнеса до последовательного развития <br/> наших проектов и реаллокации капитала в новые <br/> возможности.</p>
                        </div>
                    </div>
                    <div className="wrapperValues__card">
                        <div className="kart"><img src="/card3.png" alt="" /></div>
                        <div className="txt">
                            <h2>Команда</h2>
                            <p>Команда Fonte Capital LTD – основа успеха. Каждый <br/> сотрудник Компании – это ценный актив в рабочем <br/> процессе фонда. Наша цель – создание такой рабочей <br/> атмосферы и условий, которые позволят максимально <br/> раскрыть потенциал каждого сотрудника для достижения <br/> максимального результата.</p>
                        </div>
                    </div>
                    <div className="wrapperValues__card">
                        <div className="kart"><img src="/card4.png" alt="" /></div>
                        <div className="txt">
                            <h2>Репутация</h2>
                            <p>Ответственность и этика – основа нашей деятельности. <br/> Деятельность в рамках лучших практик (Корпоративный <br/> Кодекс этики и стандарты профессионального поведения)<br/> позволяет предлагать клиентам более качественные <br/> инвестиционные продукты, отвечающие высоким <br/> требованиям и ожиданиям самых требовательных клиентов.</p>
                        </div>
                    </div>                                                        
                </div>
            <div className="wrapperValues__line">
                <img src="/line2.png" alt="" />
            </div>
        </div>
    );
}