export class FaviconManager {
    constructor(rutaIcono) {
        this.rutaIcono = rutaIcono;
    }

    cargarFavicon() {
        let link = document.querySelector("link[rel='icon']");

        if (!link) {
            link = document.createElement("link");
            link.rel = "icon";
            document.head.appendChild(link);
        }

        link.type = "image/png";
        link.href = this.rutaIcono;
    }
}