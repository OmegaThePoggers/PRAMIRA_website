
const navBar = `
<nav class="navbar">
  <a href="home.html" class="logo">PRAMIRA</a>
  <div class="nav-links">
    <a href="home.html">Home</a>
    <a href="new-arrivals.html">New Arrivals</a>
    <a href="male.html">Male</a>
    <a href="female.html">Female</a>
    <a href="favourites.html">Favourites</a>
    <a href="cart.html" class="relative">
      Cart
      <span class="cart-count absolute -top-2 -right-4 bg-lime-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">0</span>
    </a>
    <a href="contact.html">Contact Us</a>
    <a href="signin.html">Sign In</a>
  </div>
  <div class="flex items-center">
    <input type="text" id="search-input" placeholder="Search..." class="bg-gray-800 text-white px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-lime-500">
    <button id="search-button" class="text-white ml-2"><i data-feather="search"></i></button>
  </div>
</nav>
`;

document.getElementById('navbar-container').innerHTML = navBar;
