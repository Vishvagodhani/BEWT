const url = new URL('https://example.com:8080/api/users?role=admin&active=true');

console.log("Protocol:", url.protocol);
console.log("Hostname:", url.hostname);
console.log("Pathname:", url.pathname);
console.log("Query Parameters:");

const constructedUrl = new URL('/relative/path', 'https://example.com');
constructedUrl.searchParams.append('key', 'value');
constructedUrl.toString();

console.log(constructedUrl)