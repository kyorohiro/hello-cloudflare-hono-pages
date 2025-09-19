export const onRequestGet = async () => {
    return new Response("Hello", {
        headers: {"content-type": "application/json"}
    });
}