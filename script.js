document.addEventListener("DOMContentLoaded", function () {
    const searchForm = document.getElementById("searchForm");
    const resultsDiv = document.getElementById("results");

    searchForm.addEventListener("submit", function (event) {
        event.preventDefault(); // prevent form from subitting normally

        const title = document.getElementById("title").value.trim();
        const artist = document.getElementById("artist").value.trim();

        resultsDiv.innerHTML = "<p>Searching...</p>"

        searchSong(title, artist);
    });
});

async function searchSong(title, artist) {
    const query = `recording:"${title} AND artist:"${artist}"`;
    const encodedQuery = encodeURIComponent(query);
    const url = `https://musicbrainz.org/ws/2/recording/?query=${encodedQuery}&fmt=json`
    console.log(url)

    const response = await fetch(url);

    const data = await response.json();

    displayResults(data.recordings);
}

function displayResults(recordings) {
    const resultsDiv = document.getElementById("results");
    resultsDiv.innerHTML = "<h3>Found Songs:</h3>"

    for (const recording of recordings) {
        console.log(recording);
        const artistName = recording['artist-credit'][0].name;
        const duration = recording.length;
        resultsDiv.innerHTML += `
            <div style="border: 1px solid black;">
                <h4>${recording.title}</h4>
                <p>Artist: <strong>${artistName}</strong></p>
                <p>Duration: <strong>${duration}ms</strong></p>
                <p>MBID: <strong>${recording.id}ms</strong></p>
            </div>
        `;
    }
}