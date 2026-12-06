import { Paper, Typography } from "@mui/material"

interface Props {
    basePrice: number
}

export const CalculatorHeader = ({ basePrice }: Props) => {
    return (
        <Paper elevation={3} sx={{ p: { xs: 2, sm: 3 }, mb: 4 }}>
            <Typography
                variant="h4"
                align="center"
                gutterBottom
                sx={{
                    fontSize: { xs: '1.25rem', sm: '2rem', md: '2.125rem' },
                    lineHeight: 1.2
                }}
            >
                Калькулятор стоимости натяжного потолка
            </Typography>
            <Typography
                variant="subtitle1"
                align="center"
                color="text.secondary"
                sx={{ fontSize: { xs: '0.875rem', sm: '1rem' } }}
            >
                Базовая цена: 1 м² = {basePrice} рублей
            </Typography>
        </Paper>
    )
}