// Fade-in when scrolling
const faders = document.querySelectorAll(".fade-in, .fade-up");
const appearOptions = { threshold: 0.2, rootMargin: "0px 0px -50px 0px" };

const appearOnScroll = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.style.opacity = "1";
    entry.target.style.transform = "translateY(0)";
    observer.unobserve(entry.target);
  });
}, appearOptions);

faders.forEach(fader => appearOnScroll.observe(fader));

// Razorpay Payment
document.getElementById("rzp-button").onclick = async function(e){
  const response = await fetch("/create/order", { method: "POST" });
  const order = await response.json();

  const options = {
    "key": "YOUR_KEY_ID",
    "amount": order.amount,
    "currency": "INR",
    "name": "Gym Store",
    "description": "Order Payment",
    "order_id": order.id,
    "handler": function (res){
      alert("✅ Payment Successful! ID: " + res.razorpay_payment_id);
    }
  };
  const rzp1 = new Razorpay(options);
  rzp1.open();
  e.preventDefault();
}
