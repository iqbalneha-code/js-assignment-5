let images = [

    `https://images.unsplash.com/photo-1467810563316-b5476525c0f9?w=1200`,
    `https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7nNNDrwmL0QrEITPKIJnR_GLETFWp8240lzFoeOqfeg&s=10`,
    `https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQi4N9dlSwbgJWnPq80hB5fHGQJ_cwWIXSGxvVJeNbvHw&s=10`,
    `https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQo5jYievMjXN8IPN1HAqOgnmjcCar3UvMZywFUxTp7nw&s=10`,
    `https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtzkPKKFkkBSCpEvk_TTTIFnz4UsMskSAyKcIi8huJqw&s=10`,


    `https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfzZQJhtYhmUBMjFKtXL2ssge10Hgnv4HlZXrC3rS8EQ&s=10`

]
let index = 0;
let img = document.getElementById('img');
function next() {
 if (index < images.length - 1) {
        index++;
    } else {
        index = 0;
    }
console.log("hello")
img.src = images[index];
}
function prev() {
 if (index > 0) {
        index--;
    } else {
        index = images.length - 1;
    }
console.log("hello")
img.src = images[index];
}




