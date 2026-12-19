
const WHATSAPP_NUMBER = "213550000000"; // غيّر الرقم إلى رقم المتجر

const categories = [
  {
    name: "المواد الغذائية",
    image: "https://images.unsplash.com/photo-1604719312566-8912e9c8a213?auto=format&fit=crop&w=560&q=70"
  },
  {
    name: "الخضر والفواكه",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=560&q=70"
  },
  {
    name: "الحليب ومشتقاته",
    image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=560&q=70"
  },
  {
    name: "اللحوم والدجاج",
    image: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&w=560&q=70"
  },
  {
    name: "المشروبات",
    image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=560&q=70"
  },
  {
    name: "الحلويات والمقرمشات",
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=560&q=70"
  },
  {
    name: "مواد التنظيف",
    image: "https://images.unsplash.com/photo-1585421514738-01798e348b17?auto=format&fit=crop&&qw=560&q=70"
  },
  {
    name: "العناية الشخصية",
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=560&q=70"
  }
];

const products = [
  {id:1,name:"زيت زيتون ممتاز",category:"المواد الغذائية",price:1200,image:"https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=700&q=85"},
  {id:2,name:"أرز ممتاز",category:"المواد الغذائية",price:250,image:"https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=700&q=85"},
  {id:3,name:"طماطم طازجة",category:"الخضر والفواكه",price:150,image:"https://images.unsplash.com/photo-1546094096-0df4bcaaa337?auto=format&fit=crop&w=700&q=85"},
  {id:4,name:"تفاح أحمر",category:"الخضر والفواكه",price:350,image:"https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=700&q=85"},
  {id:5,name:"حليب طازج",category:"الحليب ومشتقاته",price:130,image:"https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=700&q=85"},
  {id:6,name:"جبن",category:"الحليب ومشتقاته",price:400,image:"https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?auto=format&fit=crop&w=700&q=85"},
  {id:7,name:"لحم طازج",category:"اللحوم والدجاج",price:1800,image:"https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&w=700&q=85"},
  {id:8,name:"عصير طبيعي",category:"المشروبات",price:180,image:"https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=700&q=85"},
  {id:9,name:"حلويات متنوعة",category:"الحلويات والمقرمشات",price:300,image:"https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=700&q=85"},
  {id:10,name:"منظف منزلي",category:"مواد التنظيف",price:450,image:"https://images.unsplash.com/photo-1585421514738-01798e348b17?auto=format&fit=crop&w=700&q=85"},
  {id:11,name:"شامبو",category:"العناية الشخصية",price:550,image:"https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=85"}
];

let activeCategory = "الكل";
let cart = [];

const categoryList = document.getElementById("categoryList");
const filters = document.getElementById("filters");
const productsGrid = document.getElementById("productsGrid");

function renderCategories() {
  categoryList.innerHTML = categories.map(category => `
    <button class="category-card"
      style="background-image:url('${category.image}')"
      onclick="selectCategory('${category.name}')">
      <span>${category.name}</span>
      <small>اكتشف المنتجات ←</small>
    </button>
  `).join("");
}

function renderFilters() {
  const names = ["الكل", ...categories.map(c => c.name)];

  filters.innerHTML = names.map(name => `
    <button class="filter-btn ${activeCategory === name ? "active" : ""}"
      onclick="selectCategory('${name}')">${name}</button>
  `).join("");
}

function selectCategory(name) {
  activeCategory = name;
  renderFilters();
  renderProducts();
  document.getElementById("products").scrollIntoView({behavior:"smooth"});
}

function renderProducts() {
  const search = document.getElementById("searchInput").value.trim().toLowerCase();

  const filtered = products.filter(product => {
    const matchesCategory = activeCategory === "الكل" || product.category === activeCategory;
    const matchesSearch = product.name.toLowerCase().includes(search);
    return matchesCategory && matchesSearch;
  });

  if (!filtered.length) {
    productsGrid.innerHTML = "<p>لا توجد منتجات مطابقة لبحثك.</p>";
    return;
  }

  productsGrid.innerHTML = filtered.map(product => `
    <article class="product-card">
      <img src="${product.image}" alt="${product.name}" loading="lazy">
      <div class="product-info">
        <h3>${product.name}</h3>
        <p>${product.category}</p>
        <div class="product-bottom">
          <span class="product-price">${product.price.toLocaleString("fr-FR")} دج</span>
          <button class="add-button" onclick="addToCart(${product.id})">+ أضف للسلة</button>
        </div>
      </div>
    </article>
  `).join("");
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({...product, quantity:1});
  }

  updateCart();
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  updateCart();
}

function updateCart() {
  const count = cart.reduce((sum,item) => sum + item.quantity, 0);
  const total = cart.reduce((sum,item) => sum + item.price * item.quantity, 0);

  document.getElementById("cartCount").textContent = count;
  document.getElementById("cartTotal").textContent = total.toLocaleString("fr-FR");

  document.getElementById("cartItems").innerHTML = cart.length
    ? cart.map(item => `
      <div class="cart-row">
        <div>
          <strong>${item.name}</strong>
          <p>${item.quantity} × ${item.price} دج</p>
        </div>
        <button onclick="removeFromCart(${item.id})">حذف</button>
      </div>
    `).join("")
    : "<p>سلتك فارغة حالياً.</p>";
}

function toggleCart() {
  document.getElementById("cartPanel").classList.toggle("open");
  document.getElementById("overlay").classList.toggle("show");
}

function sendOrder() {
  if (!cart.length) {
    alert("أضف منتجات إلى السلة أولاً.");
    return;
  }

  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();

  if (!name || !phone) {
    alert("يرجى كتابة اسمك ورقم هاتفك.");
    return;
  }

  const total = cart.reduce((sum,item) => sum + item.price * item.quantity, 0);

  let message = `طلب جديد من NOVA MARKET\n`;
  message += `الاسم: ${name}\nالهاتف: ${phone}\n\nالمنتجات:\n`;

  cart.forEach(item => {
    message += `${item.name} × ${item.quantity} = ${item.price * item.quantity} دج\n`;
  });

  message += `\nالمجموع: ${total} دج`;

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}

renderCategories();
renderFilters();
renderProducts();
updateCart();
