const TelegramBot = require("node-telegram-bot-api");
const fs = require("fs");

const TOKEN = "8542868650:AAGX7OYwbzy1MhC6mTmg7khXrAOz45muQBI";
const ADMIN = "-1003655756258";

const bot = new TelegramBot(TOKEN, { polling: true });

const read = f => JSON.parse(fs.readFileSync(f));
const save = (f,d) => fs.writeFileSync(f, JSON.stringify(d,null,2));

bot.on("message", msg => {
  if (String(msg.chat.id) !== ADMIN) return;
  if (!msg.text) return;

  const text = msg.text;

  // ADD PRODUK
  if (text.startsWith("/addproduk")) {
    const [,data] = text.split("/addproduk ");
    const [name, price, ...content] = data.split("|").map(v=>v.trim());
    const products = read("products.json");
    products[name] = { price:Number(price), content:content.join("|") };
    save("products.json", products);
    bot.sendMessage(ADMIN, "✅ Produk ditambahkan");
  }

  // KONFIRMASI BAYAR
  if (text.startsWith("/confirm")) {
    const id = text.split(" ")[1];
    const orders = read("orders.json");
    const order = orders.find(o => o.id == id);
    if (!order) return bot.sendMessage(ADMIN,"❌ Order tidak ditemukan");

    const products = read("products.json");
    const product = products[order.product];

    bot.sendMessage(
      order.username,
      `✅ PEMBAYARAN BERHASIL\n\n📦 ${order.product}\n\n${product.content}`
    );

    order.status = "done";
    save("orders.json", orders);

    bot.sendMessage(ADMIN,"📤 Produk berhasil dikirim");
  }
});