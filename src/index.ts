//  Defining the Interfaces //
// Interface 1: Product//
interface Product {
  id: number
  name: string
  price: number
  quantity: number
}


//Interface 2: Order //
interface Order {
  id: number
  customerName: string
  isPremiumCustomer: boolean
  products: Product[]
  status: "pending" | "completed" | "cancelled"
}

// Task 1 //
function calculateOrderTotal(order: Order): number {
  const { status, products, isPremiumCustomer } = order
  if (status === "cancelled") return 0

  const subtotal = products.reduce((total, p) => total + p.price * p.quantity, 0)
  let finalTotal = subtotal

  if (isPremiumCustomer) finalTotal *= 0.9
  if (subtotal > 3000) finalTotal *= 0.95

  return finalTotal
}

// Task 2: Add Product to Order //
function addProduct(order: Order, product: Product): Order {
  if (order.status !== "pending") throw new Error("Cannot add products to completed or cancelled order")

  const existing = order.products.find(p => p.id === product.id)
  if (existing) existing.quantity += product.quantity
  else order.products.push(product)

  return order
}


// Task 3: Complete Order function // 
function completeOrder(order: Order): Order {
  if (order.status !== "pending") throw new Error("Only pending orders can be completed")
  if (order.products.length === 0) throw new Error("Cannot complete order with no products")
  order.status = "completed"
  return order
}


// Task 4: Get Expensive Products //
function getExpensiveProducts(order: Order, minPrice: number): Product[] {
  return order.products.filter(p => p.price > minPrice)
}


//Task 5: Cancel Order //
function cancelOrder(order: Order): Order {
  if (order.status === "completed") throw new Error("Cannot cancel a completed order")
  if (order.status !== "pending") throw new Error("Only pending orders can be cancelled")
  order.status = "cancelled"
  return order
}

// Testing
const order: Order = {
  id: 1,
  customerName: "Malinda Boateng",
  isPremiumCustomer: true,
  products: [],
  status: "pending"
}

addProduct(order, { id: 1, name: "Detergent", price: 2000, quantity: 2 })
addProduct(order, { id: 2, name: "Baby Diapers", price: 3500, quantity: 6 })
console.log("Order after adding products:", order)

const total = calculateOrderTotal(order)
console.log("Total order price:", total)

const expensive = getExpensiveProducts(order, 1000)
console.log("Expensive products:", expensive)

completeOrder(order)
console.log("Order after completion:", order)

try { cancelOrder(order) }
catch (err: any) { console.log("Error when cancelling completed order:", err.message) }