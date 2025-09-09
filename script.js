document.addEventListener('DOMContentLoaded', function () {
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

function searchSong(title, artist) {
    const resultsDiv = document.getElementById("results")
    resultsDiv.innerHTML = `
        <h3>Searching for:</h3>
        <p>Title: <strong>${title}</strong></p>
        <p>Artist: <strong>${artist}</strong></p>
        <p>Next: We'll connect to the MusicBrainz API...</p>
    `;
}