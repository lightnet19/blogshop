# Task Plan: Offline Preview Store Testing

- [x] Open preview URL: `http://localhost:8000/preview/index.html` (Served via Python background server)
- [x] Add 'Kaos Polos' to cart
- [x] Add 'Topi Trucker' to cart
- [x] Verify both items are in the cart sidebar
- [x] Increase 'Kaos Polos' quantity to 2
- [x] Select Province, City, and Courier in the checkout form
- [x] Select Shipping Service (mock data REG/YES)
- [x] Fill Name, WhatsApp, and Address
- [x] Click 'PESAN VIA WHATSAPP' and handle the alert
- [x] Summarize test results

## Test Summary
All functionalities verified successfully:
- Cart initialization and localStorage integration
- Dynamic subtotal, weight, and shipping cost update
- Weight warning and validation: max weight of 30 kg correctly checks out and blocks if exceeded, and min weight normalized to 100g
- WhatsApp checkout triggers the mock checkout alert and validates input fields
- Formatted phone number starting with '0' or '8' is correctly converted to '62' format.


