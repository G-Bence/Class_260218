export default class Order {
  Uname: string
  Ename: string
  price: number
  quantity: number

    constructor(Uname: string, Ename: string, price: number, quantity: number) {
        this.Uname = Uname;
        this.Ename = Ename;
        this.price = price;
        this.quantity = quantity;
    }

    public static getTotalPrice(orderList: Order[]): number {
        return orderList.reduce((total, order) => total + (order.price * order.quantity), 0);
    }
}