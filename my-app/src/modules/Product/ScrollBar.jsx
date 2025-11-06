import "../../theme/scss/ScrollBar.scss"

export function ScrollBar() {

    return (
        <div className="container-icons">
            <a href="вставишь ссылку на емайл">
                <div className="emal"><img src="/email.png" alt="" /></div>
            </a>
            <a href="вставишь ссылку на тг">
                <div className="telegram"><img src="/telegram.png" alt="" /></div>
            </a>
        </div>
    );
}