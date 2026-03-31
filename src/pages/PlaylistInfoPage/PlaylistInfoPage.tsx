import { Link, useParams } from "react-router-dom";
import { PLAYLISTS } from "../../data";

export function PlaylistInfoPage() {
    const { playlistId } = useParams();

    const playlist = PLAYLISTS.find(
        (p) => p.id === Number(playlistId)
    );

    if (!playlist || playlist.genre === "Non Music") {
        return <h2>Такого плейлиста нет 😢</h2>;
    }

    return (
        <div>
            <h1>{playlist.name}</h1>

            <p>
                Жанр:{" "}
                <Link to={`/playlists?genre=${playlist.genre}`}>
                    {playlist.genre}
                </Link>
            </p>

            <ul>
                {playlist.songs.map((song, index) => (
                    <li key={`${song}-${index}`}>{song}</li>
                ))}
            </ul>
        </div>
    );
}
