import { PLAYLISTS } from "../../data";
import "./PlaylistPage.css"
import { Link, useSearchParams } from "react-router-dom";

export function PlaylistPage() {
    const [searchParams, setSearchParams] = useSearchParams();

    const nameFilter = searchParams.get("name")?.toLowerCase() ?? "";
    const genreFilter = searchParams.get("genre") ?? "";

    const filteredPlaylists = PLAYLISTS.filter(
        (p) =>
            p.genre !== "Non Music" &&
            p.name.toLowerCase().includes(nameFilter) &&
            (!genreFilter || p.genre === genreFilter)
    );

    return (
        <div>
            <h1>Плейлисты</h1>
            <label>Введите название альбома{" "}</label>
            <input
                placeholder=""
                className="playlist-search"
                value={nameFilter}
                onChange={(e) =>
                    setSearchParams({
                        name: e.target.value,
                        genre: genreFilter,
                    })
                }
            />

            <select
                value={genreFilter}
                onChange={(e) =>
                    setSearchParams({
                        name: nameFilter,
                        genre: e.target.value,
                    })
                }
            >
                <option value="">Все жанры</option>
                {Array.from(
                    new Set(PLAYLISTS.map((p) => p.genre).filter((g) => g !== "Non Music"))
                ).map((genre) => (
                    <option key={genre} value={genre}>
                        {genre}
                    </option>
                ))}
            </select>

            <ul>
                {filteredPlaylists.map((playlist) => (
                    <li key={playlist.id}>
                        <Link to={`/playlists/${playlist.id}`}>
                            {playlist.name}
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}