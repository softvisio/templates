import WebpackComponent from "@corejslib/vue/webpack-components/main";

export default class extends WebpackComponent {

    // static
    static get location () {
        return import.meta.dirname;
    }
}
