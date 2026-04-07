import { getlistdiff } from "./module/difproject.js";
import { getfooter } from "./module/footer.js";
import { getheader } from "./module/header.js";
import { getlist } from "./module/projects_list.js";

document.addEventListener("DOMContentLoaded", () => {
    try {
        getlist();
        getfooter();
        getheader();
        getlistdiff();
    } catch (error) {
        console.log(error)
    }
});