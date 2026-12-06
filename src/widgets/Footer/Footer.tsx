import {Link as RouterLink} from "react-router-dom"
import PhoneIcon from "@mui/icons-material/Phone"
import {Path} from "@/app/routing"
import s from "./Footer.module.css"

export const Footer = () => {
    const currentYear = new Date().getFullYear()

    return (
        <footer className={s.footer}>
            <div className={s.container}>
                <div className={s.grid}>

                    <div className={s.companyCol}>
                        <div className={s.title}>НАТЯЖНЫЕ ПОТОЛКИ</div>
                        <p className={s.text}>
                            Качественные натяжные потолки в Старом Осколе.
                            Замер бесплатно, монтаж от 550 р/м².
                        </p>
                    </div>

                    <div>
                        <div className={s.title}>Навигация</div>
                        <RouterLink to={Path.Catalog} className={s.link}>Каталог</RouterLink>
                        <RouterLink to={Path.Calculate} className={s.link}>Калькулятор</RouterLink>
                        <RouterLink to={Path.OrderPage} className={s.link}>Оставить заявку</RouterLink>
                    </div>

                    <div>
                        <div className={s.title}>Контакты</div>
                        <a href="tel:+79803215541" className={s.contactRow}
                           style={{color: "inherit", textDecoration: "none"}}>
                            <PhoneIcon className={s.phoneIcon}/> +7 980 321-55-41
                        </a>
                    </div>

                </div>

                <hr className={s.divider}/>

                <div className={s.copyright}>
                    © {currentYear} Натяжные потолки. Все права защищены.
                </div>
            </div>
        </footer>
    )
}