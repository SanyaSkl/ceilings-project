import {useAppDispatch, useAppSelector} from "@/shared/hooks"
import {toggleFavorite} from "../model/favoritesSlice"
import {selectFavorites} from "../model/selectors"
import {IconButton} from "@mui/material"
import FavoriteIcon from "@mui/icons-material/Favorite"
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder"

type Props = {
    id: string
}

export const FavoriteButton = ({id}: Props) => {
    const dispatch = useAppDispatch()
    const favorites = useAppSelector(selectFavorites)

    const isFavorite = favorites.includes(id)

    return (
        <IconButton
            onClick={() => dispatch(toggleFavorite(id))}
            aria-label={isFavorite ? "Убрать из избранного" : "Добавить в избранное"}
            color={isFavorite ? "error" : "default"}
            size="small"
            sx={{
                bgcolor: "background.paper",
                "&:hover": {bgcolor: "background.paper"},
            }}
        >
            {isFavorite ? <FavoriteIcon/> : <FavoriteBorderIcon/>}
        </IconButton>
    )
}