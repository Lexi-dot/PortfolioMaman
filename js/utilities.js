
// Load the footer from an external HTML file
fetch('shared/footer.html')
    .then(response => response.text())
    .then(data => {
        document.getElementById('footer-placeholder').innerHTML = data;
    });

// Load the navigation bar from an external HTML file
fetch('shared/nav.html')
    .then(response => response.text())
    .then(data => {
        document.getElementById('nav-placeholder').innerHTML = data;
    });
 
// Opens an email with the current page's address already filled in
function reportBug() {
    const subject = encodeURIComponent('Problème sur le site');
    const body = encodeURIComponent(
        "Bonjour!\n\nJ'ai remarqué un problème sur cette page :\n" +
        window.location.href +
        "\n\nCe qui s'est passé :\n\n"
    );
    window.location.href = 'mailto:contact.studio@gmail.com?subject=' + subject + '&body=' + body;
}