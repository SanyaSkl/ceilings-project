import {Box, IconButton, Paper, Typography, useMediaQuery, useTheme} from "@mui/material"
import RestartAltIcon from "@mui/icons-material/RestartAlt"

interface Props {
    total: number
    onReset: () => void
}

export const TotalPricePanel = ({total, onReset}: Props) => {
    const formattedTotal = total.toLocaleString("ru")
    const theme = useTheme()
    const isMobile = useMediaQuery(theme.breakpoints.down("sm"))

    return (
        <Paper
            elevation={6}
            sx={{
                position: "sticky",
                bottom: {xs: 8, sm: 16},
                mt: 3,
                p: {xs: 1.5, sm: 2},
                bgcolor: "primary.main",
                color: "white",
                borderRadius: 2,
                display: "flex",
                flexDirection: {xs: "column", sm: "row"},
                justifyContent: "space-between",
                alignItems: "center",
                gap: {xs: 0.5, sm: 2},
            }}
        >
            <Typography
                variant="subtitle1"
                sx={{
                    fontSize: {xs: "0.9rem", sm: "1.05rem"},
                    fontWeight: 500,
                    textAlign: "center",
                }}
            >
                {isMobile ? "Итого:" : "Стоимость натяжного потолка:"}
            </Typography>

            <Box sx={{display: "flex", alignItems: "center", gap: 1}}>
                <Typography
                    variant="h6"
                    fontWeight="bold"
                    sx={{fontSize: {xs: "1.25rem", sm: "1.5rem"}}}
                >
                    {formattedTotal} руб.
                </Typography>
                <IconButton onClick={onReset} color="inherit" size="small" aria-label="сбросить">
                    <RestartAltIcon/>
                </IconButton>
            </Box>
        </Paper>
    )
}