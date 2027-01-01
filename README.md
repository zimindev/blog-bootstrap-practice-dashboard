# Bootstrap Practice: An Admin Panel with a Sidebar 🎛️

![Bootstrap Practice: An Admin Panel with a Sidebar](cover.png)

> Build an admin dashboard with Bootstrap 5: a sidebar that becomes a panel on a phone, cards with numbers, a table with search and a dark theme.

📖 Read on the blog: [blog.zimin.dev/bootstrap-admin-dashboard-layout-sidebar-example](https://blog.zimin.dev/bootstrap-admin-dashboard-layout-sidebar-example/)

▶️ Live demo: [zimindev.github.io/blog-bootstrap-practice-dashboard](https://zimindev.github.io/blog-bootstrap-practice-dashboard/)

Hi, friends! Admin panels are where Bootstrap is at its best: nobody asks for a unique design, and everybody wants it by Friday. We will make a page with a side menu, numbers, a table with a filter and a dark theme. Press Phone: the menu hides and opens with a button.

```html
<div class="d-lg-flex min-vh-100">
  <aside class="offcanvas-lg offcanvas-start bg-body-tertiary border-end flex-shrink-0" tabindex="-1" id="side"
         aria-labelledby="side-title" style="width: 240px">
    <div class="offcanvas-header">
      <h2 class="offcanvas-title h5" id="side-title">🪴 Green Corner</h2>
      <button type="button" class="btn-close" data-bs-dismiss="offcanvas" data-bs-target="#side" aria-label="Close"></button>
    </div>
    <div class="offcanvas-body d-block p-3">
      <p class="h5 d-none d-lg-block mb-4">🪴 Green Corner</p>
      <ul class="nav nav-pills flex-column">
        <li class="nav-item"><a class="nav-link active" aria-current="page" href="#">📊 Overview</a></li>
        <li class="nav-item"><a class="nav-link link-body-emphasis" href="#">📦 Orders</a></li>
        <li class="nav-item"><a class="nav-link link-body-emphasis" href="#">🌿 Plants</a></li>
      </ul>
    </div>
  </aside>

  <main class="flex-grow-1 p-3 p-lg-4" style="min-width: 0">
    <div class="d-flex align-items-center gap-2 mb-4">
      <button class="btn btn-outline-secondary d-lg-none" type="button" data-bs-toggle="offcanvas"
              data-bs-target="#side" aria-controls="side" aria-label="Menu">☰</button>
      <h1 class="h4 mb-0 me-auto">Overview</h1>
      <button class="btn btn-outline-secondary" type="button" id="theme" aria-label="Change the theme">🌙</button>
    </div>

    <div class="row row-cols-2 row-cols-xl-4 g-3 mb-4">
      <div class="col"><div class="card h-100"><div class="card-body">
        <div class="text-body-secondary small">Orders</div><div class="h3 mb-0">128</div>
        <small class="text-success-emphasis">▲ 12% this week</small></div></div></div>
      <div class="col"><div class="card h-100"><div class="card-body">
        <div class="text-body-secondary small">Money</div><div class="h3 mb-0">$3,420</div>
        <small class="text-success-emphasis">▲ 8% this week</small></div></div></div>
      <div class="col"><div class="card h-100"><div class="card-body">
        <div class="text-body-secondary small">Returns</div><div class="h3 mb-0">4</div>
        <small class="text-danger-emphasis">▲ 1 more</small></div></div></div>
      <div class="col"><div class="card h-100"><div class="card-body">
        <div class="text-body-secondary small">The plan of the month</div><div class="h3 mb-2">68%</div>
        <div class="progress" role="progressbar" aria-label="The plan" aria-valuenow="68" aria-valuemin="0" aria-valuemax="100" style="height: 6px">
          <div class="progress-bar bg-success" style="width: 68%"></div></div></div></div></div>
    </div>

    <div class="card">
      <div class="card-header d-flex flex-wrap gap-2 align-items-center">
        <span class="me-auto">New orders</span>
        <input type="search" class="form-control form-control-sm w-auto" id="search" placeholder="Search" aria-label="Search in orders">
      </div>
      <div class="table-responsive">
        <table class="table table-hover align-middle mb-0">
          <thead><tr><th scope="col">Client</th><th scope="col">Plant</th><th scope="col" class="text-end">Sum</th><th scope="col">Status</th></tr></thead>
          <tbody id="orders"></tbody>
        </table>
      </div>
    </div>
  </main>
</div>

<script>
  const orders = [
    { client: 'Anna', plant: 'Fern', sum: 15, status: 'Paid' },
    { client: 'Marko', plant: 'Cactus', sum: 9, status: 'Waiting' },
    { client: 'Olena', plant: 'Palm', sum: 40, status: 'Paid' },
    { client: 'Ivan', plant: 'Cactus', sum: 18, status: 'Cancelled' },
  ];
  const colors = { Paid: 'text-bg-success', Waiting: 'text-bg-warning', Cancelled: 'text-bg-danger' };
  const body = document.querySelector('#orders');

  function show(text = '') {
    const found = orders.filter((order) =>
      Object.values(order).join(' ').toLowerCase().includes(text.trim().toLowerCase()));

    body.innerHTML = found.length ? '' : '<tr><td colspan="4" class="text-center text-body-secondary py-4">Nothing found</td></tr>';

    for (const order of found) {
      const row = body.insertRow();
      row.insertCell().textContent = order.client;
      row.insertCell().textContent = order.plant;
      row.insertCell().textContent = '$' + order.sum;
      row.cells[2].className = 'text-end';
      const badge = document.createElement('span');
      badge.className = 'badge ' + colors[order.status];
      badge.textContent = order.status;
      row.insertCell().append(badge);
    }
  }

  document.querySelector('#search').addEventListener('input', (event) => show(event.target.value));
  document.querySelector('#theme').addEventListener('click', () => {
    const root = document.documentElement;
    root.dataset.bsTheme = root.dataset.bsTheme === 'dark' ? 'light' : 'dark';
  });
  show();
</script>
```

## The frame

```html
<div class="d-lg-flex min-vh-100">
  <aside class="offcanvas-lg offcanvas-start flex-shrink-0" id="side" tabindex="-1" style="width: 240px">…</aside>
  <main class="flex-grow-1" style="min-width: 0">…</main>
</div>
```

- `d-lg-flex`: two columns from 992px. Below it there is only the page.
- `offcanvas-lg`: from 992px it is a usual column, below it is a sliding panel. One menu for both cases, not two copies.
- `min-width: 0` on `main` is the small line that saves everything. Without it a wide table pushes the page out of the screen.

## A side menu that stays

On a long page the menu should not go up together with the table:

`style.css`:

```css
@media (min-width: 992px) {
  #side { position: sticky; top: 0; height: 100vh; overflow-y: auto; }
}
```

## Numbers

- Two cards in a line on a phone, four on a big screen: `row-cols-2 row-cols-xl-4`.
- Show not only a number but also the change. "128" says little, "12% more than last week" says a lot.
- There is an arrow and a word next to the colour: not everybody can tell red from green.

## Data from visitors is not HTML

Look how the table is filled in: `textContent`, not `innerHTML`. A client can write `<img src=x onerror=…>` instead of a name. With `innerHTML` this code would run in the browser of the administrator, with all the rights.

## Real data

```javascript
async function loadOrders() {
  const response = await fetch('/api/orders?status=new');
  if (!response.ok) throw new Error('Orders did not load');
  return response.json();
}
```

With a few hundred rows a filter in the browser is enough. When there are thousands, search and pages must be made by the server:

```html
<nav aria-label="Pages of orders">
  <ul class="pagination pagination-sm justify-content-end mb-0">
    <li class="page-item disabled"><span class="page-link">Back</span></li>
    <li class="page-item active" aria-current="page"><span class="page-link">1</span></li>
    <li class="page-item"><a class="page-link" href="?page=2">2</a></li>
    <li class="page-item"><a class="page-link" href="?page=2">Next</a></li>
  </ul>
</nav>
```

## What next

- Draw a chart in one more card, for example with [Chart.js](https://www.chartjs.org/).
- Save the theme in `localStorage`, as in the article about dark mode.
- And the most important: hiding a button is not protection. Check the rights on the server for every action.

## Code examples

The demo is in `index.html`, `style.css` and `script.js`. Bootstrap 5.3.9 is loaded from jsDelivr. All snippets from the article as separate files:

- [01-intro.html](examples/01-intro.html)
- [02-the-frame.html](examples/02-the-frame.html)
- [03-a-side-menu-that-stays.css](examples/03-a-side-menu-that-stays.css)
- [04-real-data.js](examples/04-real-data.js)
- [05-real-data.html](examples/05-real-data.html)

---

Author: [Sasha Zimin](https://zimin.dev) · Blog: [blog.zimin.dev](https://blog.zimin.dev)
