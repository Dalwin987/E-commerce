
// Simple order email template
const orderEmailTemplate = ({ product, payment_status, delivery_address, subTotalAmt, totalAmt, url }) => {
    return `
        <h2>Thank you for your order!</h2>
        <p>Your order has been placed successfully. Here are the details:</p>
        <ul>
            <li><strong>Product:</strong> ${product.name}</li>
            <li><img src="${product.image}" alt="${product.name}" width="100"/></li>
            <li><strong>Payment Status:</strong> ${payment_status}</li>
            <li><strong>Delivery Address:</strong> ${delivery_address}</li>
            <li><strong>Subtotal:</strong> $${subTotalAmt}</li>
            <li><strong>Total:</strong> $${totalAmt}</li>
        </ul>
        <p>Please verify your order by clicking the link below:</p>
        <a href="${url}">Verify Order</a>
    `;
}
export default orderEmailTemplate;