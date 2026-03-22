const {createApp, ref} = Vue

createApp({
    setup() {
        const emoji = ref("😉");
        const code = ref("200");
        const message = ref("Server error already fix.");
        const button = ref("Browse");
        return { emoji, code, message, button}
    }
}).mount("#app")


createApp({
    setup() {
        const title = ref("200");
        return { title }
    }
}).mount("#title")