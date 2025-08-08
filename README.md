# Hello learner,

This HTML folder contains web developing codes <strong>for beginners.</strong> If you are interested, here are some links that you can use tutorials from [GeeksforGeeks](http://www.geeksforgeeks.org) or [w3schools](http://www.w3schools.com). Below, is a simple try-it code

## Hello world
- index.html
```html
<!DOCTYPE html>
<html lang="en">
    <head>
        <title>Hello World</title> <!--Hello world on tab -->
    </head>
    <body>
        <p>Hello World</p>
    </body>
</html>
```
### If you would add some decorations and some stying, you can make a CSS file
- style.css
```css
body {
    background-color: "color"; /* color, hexcode, RGB, etc */
    color: "color"; /* RGB, HEX, color, etc */
}

```
#### Add a class name for specific elements
- index.html
``` html
<!-- add classname header -->
<body class="header">  
    <p>Hello World</p>
</body>
```

- style.css
```css
/* use . for classname, and # for id */
.header {
    background-color: /* background color */;
    color: /* text color*/;
}
```
Make sure to link the CSS to the HTML in the "head" section
```html
<link rel='stylesheet' href='style.css'>
```
## What about JS?
First create a new html
- index.html
```html
<!DOCTYPE html>
<html lang="en">
    <head>
        <title>JS website</title>
        <link rel="stylesheet" href="style.css"> <!-- Linked CSS -->
    </head>
    <body>
        <h1 id="out">Hello World</h1>
        <button onclick='on_click()'>Click me!</button>
        <script src='script.js'></script> <!-- Do not forget -->
    </body>
</html>
```
The css does not need to be modified<br>
Now let us add the interaction
- script.js
```js
const element = document.getElementById('out');
function on_click() {
    element.innerHTML = 'Content Changed!'
}

```
If you would like more examples, check out the websites provided
<hr>

# Happy Hacking!