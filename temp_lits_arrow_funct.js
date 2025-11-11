const welcomeMessage = `Hello Natheefah!
Welcome to your JavaScript practice session.

Today's goals:
    - Template literals (multiline & interpolation)
    - Arrow functions
    - Array methods with arrows

Have fun! 🎉`;

console.log(welcomeMessage);

function createUserCard(user) {
    return `
    <article class="user-card" style="border:1px solid #ddd; padding:12px; border-radius:8px; max-width:320px;">
        <h2>${user.name}</h2>
        <p><strong>Role:</strong> ${user.role}</p>
        <p><strong>Skills:</strong> ${user.skills.join(', ') || 'None'}</p>
        <button onclick="alert('Hello, ${user.name}!')">Say hi</button>
    </article>
    `;
}

const sampleUser = { name: 'Natheefah Rayners', role: 'Junior Software Developer', skills: ['HTML', 'CSS', 'JavaScript', 'Python', 'Git'] };
const html = createUserCard(sampleUser);
console.log(html);

function add(a, b) {
    return a + b;
}

const addArrow = (a, b) => a + b;

function square(x) {
    return x * x;
}

const squareArrow = x => x * x;

function describeUser(user) {
    const name = user.name || 'Anonymous';
    return `${name} — ${user.role || 'No role'}`;
}

const describeUserArrow = user => {
    const name = user.name || 'Anonymous';
    return `${name} — ${user.role || 'No role'}`;
};

const nums = [1, 2, 3, 4, 5];

const doubled = nums.map(n => n * 2);

const evens = nums.filter(n => n % 2 === 0); 

const sum = nums.reduce((acc, n) => acc + n, 0); 

nums.forEach(n => console.log('num:', n));

const oddDoubledSquares = nums
    .filter(n => n % 2 !== 0)     
    .map(n => n * 2)              
    .map(n => n * n);             

console.log({ doubled, evens, sum, oddDoubledSquares });