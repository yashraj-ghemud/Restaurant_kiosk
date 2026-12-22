import db from '../../db.json';

// Stands in for json-server when no API address is configured. Orders live in localStorage,
// so a kiosk tab and a kitchen tab in the same browser see each other.
const KEY = 'rk_demo_orders';
const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } };
const write = (orders) => localStorage.setItem(KEY, JSON.stringify(orders));

const menu = db.menu.map((item) => ({ ...item, image: `${import.meta.env.BASE_URL}${item.image.slice(1)}` }));

export default async function demoAdapter(config) {
  const [, resource, id] = config.url.split('?')[0].split('/');
  const method = config.method.toLowerCase();
  const body = config.data ? JSON.parse(config.data) : null;
  const orders = read();
  const index = orders.findIndex((o) => String(o.id) === id);

  const reply = (data, status = 200) => ({ data, status, statusText: '', headers: {}, config });
  if (resource === 'menu') return reply(menu);
  if (resource === 'orders') {
    if (method === 'post') {
      const order = { ...body, id: Date.now() };
      write([order, ...orders]);
      return reply(order, 201);
    }
    if (!id) return reply(orders);
    if (index >= 0) {
      if (method === 'get') return reply(orders[index]);
      if (method === 'delete') { orders.splice(index, 1); write(orders); return reply({}); }
      if (method === 'patch') { Object.assign(orders[index], body); write(orders); return reply(orders[index]); }
    }
  }
  throw Object.assign(new Error('Not found'), { config, response: reply(null, 404) });
}
