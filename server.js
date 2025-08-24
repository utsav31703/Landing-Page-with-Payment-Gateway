import express from "express";
import bodyParser from "body-parser";
import Razorpay from "razorpay";

const app = express();
app.set("view engine", "ejs");
app.use(bodyParser.json());
app.use(express.static("public"));

// Razorpay instance
const razorpay = new Razorpay({
  key_id: "YOUR_KEY_ID",      // Replace with Razorpay Dashboard Key
  key_secret: "YOUR_KEY_SECRET"
});

// Landing Page
app.get("/", (req, res) => {
  res.render("index");
});

// Payment Order
app.post("/create/order", async (req, res) => {
  try {
    const options = {
      amount: 299900, // ₹2999 (in paise)
      currency: "INR",
      receipt: "order_rcptid_11"
    };
    const order = await razorpay.orders.create(options);
    res.json(order);
  } catch (err) {
    res.status(500).send(err);
  }
});

app.listen(3000, () => console.log("🚀 Server running on http://localhost:3000"));
