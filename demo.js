// function to calculate the area of a cicrle
function calculateCircleArea(radius) {
    if (radius < 0) {
        throw new Error("Radius cannot be negative");
    }
    return Math.PI * radius * radius;
}

// function to calculate the area of a rectangle
function calculateRectangleArea(width, height) {
    if (width < 0 || height < 0) {
        throw new Error("Width and height cannot be negative");
    }
    return width * height;
}

// function to validate an email address using regex
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}


// function to to fetch data from an API and log the response
async function fetchData(url) {
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        console.log(data);
    } catch (error) {
        console.error("Error fetching data:", error);
    }
}

// function to calculate the factorial of a number
function factorial(n) {
    if (n < 0) {
        throw new Error("Factorial is not defined for negative numbers");
    }
    if (n === 0 || n === 1) {
        return 1;
    }
    return n * factorial(n - 1);
}

// function to check if a number is prime
function isPrime(num) {
    if (typeof num !== 'number' || !Number.isFinite(num) || !Number.isInteger(num)) {
        return false;
    }
    if (num <= 1) {
        return false;
    }
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
            return false;
        }
    }
    return true;
}