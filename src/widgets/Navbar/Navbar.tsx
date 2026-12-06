import {useState} from "react"
import {Link} from "react-router-dom"
import {Box, Button, Drawer, IconButton, Typography} from "@mui/material"
import MenuIcon from "@mui/icons-material/Menu"
import CloseIcon from "@mui/icons-material/Close"
import {Path} from "@/app/routing"
import s from "./Navbar.module.css"

const navLinks = [
    {label: "Каталог", path: Path.Catalog},
    {label: "Калькулятор", path: Path.Calculate},
    {label: "Фото", path: Path.Photos},
    {label: "Услуги", path: Path.Services},
    {label: "Заявка", path: Path.OrderPage},
]

export const Navbar = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

    const toggleMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen)

    return (
        <nav>
            <div className={s.nav}>

                <div className={s.number}>
                    <img className={s.phoneImg} src="/images/phone.png" alt="phone"/>
                    +7980-321-55-41
                </div>

                <h2 className={s.tagline}>Мы едем к вашим соседям</h2>

                <div className={s.desktopMenu}>
                    {navLinks.map((link) => (
                        <Button
                            key={link.path}
                            variant="contained"
                            component={Link}
                            to={link.path}
                        >
                            {link.label}
                        </Button>
                    ))}
                </div>

                <IconButton className={s.burgerButton} onClick={toggleMenu}>
                    <MenuIcon fontSize="large"/>
                </IconButton>
            </div>

            <Drawer anchor="right" open={isMobileMenuOpen} onClose={toggleMenu}>
                <Box className={s.mobileDrawer}>
                    <Box display="flex" justifyContent="flex-end">
                        <IconButton onClick={toggleMenu}>
                            <CloseIcon/>
                        </IconButton>
                    </Box>

                    <Typography variant="h6" fontWeight="bold" color="primary">
                        Навигация
                    </Typography>

                    <div className={s.mobileDrawerLinks}>
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                onClick={toggleMenu}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>

                    <Box mt="auto" display="flex" flexDirection="column" gap={1}>
                        <Typography variant="body2" color="text.secondary">Звоните нам:</Typography>
                        <Typography fontWeight="bold">+7 980 321-55-41</Typography>
                    </Box>
                </Box>
            </Drawer>
        </nav>
    )
}