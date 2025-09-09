export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  imageUrl: string;
  restaurantName: string;
  restaurantId: string;
}

export interface OrderForm {
  customerName: string;
  customerPhone: string;
  address: {
    cep: string;
    street: string;
    number: string;
    complement?: string;
    neighborhood: string;
    city: string;
  };
  paymentMethod: "credit" | "debit" | "pix" | "cash";
}

export const FOOD_CATEGORIES = [
  { id: "pizza", name: "Pizza", image: "🍕" },
  { id: "hamburguer", name: "Hambúrguer", image: "🍔" },
  { id: "sushi", name: "Sushi", image: "🍣" },
  { id: "mexicana", name: "Mexicano", image: "🌮" },
  { id: "chinesa", name: "Chinês", image: "🥡" },
  { id: "saudavel", name: "Saudável", image: "🥗" },
  { id: "sobremesas", name: "Sobremesas", image: "🍰" },
] as const;
