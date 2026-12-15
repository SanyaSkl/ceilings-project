import { Container, Typography } from "@mui/material"

export const ServicesPage = () => {
    return (
        <Container sx={{ py: 6, textAlign: "center" }}>
            <Typography variant="h5" gutterBottom>
                Наши услуги
            </Typography>
            <Typography variant="body1" color="text.secondary">
                Страница «Услуги» находится в разработке.
            </Typography>
        </Container>
    )
}