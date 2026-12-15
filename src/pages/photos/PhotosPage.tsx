import { Container, Typography } from "@mui/material"

export const PhotosPage = () => {
    return (
        <Container sx={{ py: 6, textAlign: "center" }}>
            <Typography variant="h5" gutterBottom>
                Фото наших работ
            </Typography>
            <Typography variant="body1" color="text.secondary">
                Страница «Фото» находится в разработке.
            </Typography>
        </Container>
    )
}