const url = new URL('https://example.com');

url.pathname = '/vishva';
url.searchParams.append('id', '101');
url.searchParams.append('name', 'mobile');

console.log("Final URL:", url.href);