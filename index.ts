// interface INotificationService {
//     sendNotification(message: string): void
// }


// class EmailService implements INotificationService {
//     sendNotification(message: string): void {
//         console.log("Email sent", message)
//     }
// }

// class WhatsAppService implements INotificationService {
//     sendNotification(message: string): void {
//         console.log("WhatsApp message:", message)
//     }
// }

// class UserService {
//     constructor(private readonly notificationService: INotificationService) { }

//     registerUser() {
//         console.log("The User is Registered")
//         this.notificationService.sendNotification("User registration Completed")
//     }

// }

// const notificationService = new EmailService();
// const notificationService2 = new WhatsAppService();
// const userService = new UserService(notificationService2);

// userService.registerUser();


// interface INotificationService {
//     sedNotificatoin(message: string): void;
// }

// class WhatsAppService implements INotificationService {
//     sedNotificatoin(message: string): void {
//         console.log("WhatsApp Notification ::::::::::", message);
//     }
// }

// class EmailNotification implements INotificationService {
//     sedNotificatoin(message: string): void {
//         console.log("EmailNotification :::::::::::", message);
//     }
// }


// class UserService {
//     constructor(private readonly notificationService = new WhatsAppService()) { }
//     register() {
//         console.log("user registered succefully");
//         this.notificationService.sedNotificatoin("confirmed registration");
//     }
// }


// const emailNotification = new EmailNotification();
// const whatsAppService = new WhatsAppService();
// const user = new UserService();
// // const user = new UserService(whatsAppService);

// user.register()




// interface IUserRepo {
//     save(user:any): void;
// }

// class MongoDB implements IUserRepo {
//     save(user: any): void {
//         console.log("the data from the DB is here with id",user);
//     }
// }

// class UserService {

//     constructor(private readonly databaseService : IUserRepo){}

//     createUser(user: any) {
//         this.databaseService.save(user);
//     }

// }

// const mongodb = new MongoDB();
// const userService = new UserService(mongodb);

// userService.createUser("cezanne")


// abstract class NotificationService {
//     abstract send(message: string): void;
// }

// class EmailService extends NotificationService {
//     send(message: string): void {
//         console.log("Email:", message);
//     }
// }

// class UserService {
//     constructor(
//         private notification: NotificationService
//     ) {}

//     register() {
//         this.notification.send("Welcome!");
//     }
// }
// const send = new EmailService()
// const user = new UserService(send)
// user.register()


// interface INotificationService {
//     sendNotification(message: string): void;
// }

// class EmailService implements INotificationService {
//     sendNotification(message: string) {
//         console.log(message);
//     }
// }

// class UserService {

//     constructor(
//         private emailService: INotificationService
//     ) { }

//     registerUser() {
//         this.emailService.sendNotification(
//             "Welcome user"
//         );
//     }
// }

// const notificationService = new EmailService();
// const userService = new UserService(notificationService)

// abstract class paymentRervice {

//     abstract pay(amount: number): void;
//     printReceipt(amount: number) {
//         console.log("the payment of rupees", amount, "is done ")
//     };
// }

// class paypalserve extends paymentRervice {
//     pay(amount: number): void {
//         console.log("payment completed",amount);
//     }
// }

// const newpay = new paypalserve();
// newpay.pay(1000)
// newpay.printReceipt(1000)




// interface OrderItem {
//     name: string;
//     price: number;
//     quantity: number;
// }

// class Order {
//     private readonly tax = 0.18;

//     calculateTotalAmmount(items: OrderItem[], discount: number) {
//         const subtotal = items.reduce((sum, item) => (sum + item.price) * item.quantity,0);
//         const taxAmt = subtotal*this.tax;
//         const res = subtotal + taxAmt - discount;
//         console.log(res);
//     }
// }

// const order = new Order();
// order.calculateTotalAmmount([{ name: "Laptop", price: 50000, quantity: 1 }],100)
// order.calculateTotalAmmount([{ name: "Mouse", price: 1000, quantity: 2 }],300)



// interface IUserRepo {
//     create(data: any): void;
//     read(id: number): void;
//     update(id: number): void;
//     delete(id: number): void;
// }


// class UserService implements IUserRepo {

//     create(data: any): void {
//         console.log("user created",data)
//     }

//     delete(id: number): void {
//         console.log("user read")
//     }

//     read(id: number): void {
//         console.log("user updated")
//     }

//     update(id: number): void {
//         console.log("user deleted")
//     }

// }

// class UserController {
//     constructor(private readonly userService:IUserRepo){}
//     createUser(data:any){
//         this.userService.create(data);
//     }
//     readUser(id:number){
//         this.userService.read(id)
//     }
// }
// const userService1 = new UserService()
// const user = new UserController(userService1)
// user.createUser("hshshsh");
// interface IScan {
//     scan():void
// }

// interface IPrint {
//     print():void
// }

// class MultiMachine implements IScan ,IPrint{
//     print(): void {
//         console.log("scaning completed")
//     }
//     scan(): void {
//         console.log("printing completed")
//     }
// }

// const multi = new MultiMachine();

// multi.print();
// multi.scan();

// interface IPaymentProcessor {
//     pay(amount:number):void;
//     refund(amount:number):void;
// }

abstract class Payment {

    abstract pay(amount: number): void;
    abstract refund(amount: number): void;
    printPaymentReceipt(amt: number) {
        console.log("You have payed Rs:", amt, "is completed");
    }
    printRefundReceipt(amt: number) {
        console.log("Refund of Rs:", amt, "is completed");
    }

}

class UPIPayment extends Payment {
    pay(amount: number): void {
        console.log("Processing UPI Payment of rs:", amount)
    }
    refund(amount: number): void {
        console.log("Refunding UPI Payment of Rs:", amount)
    }
}

class CardPayment extends Payment {
    pay(amount: number): void {
        console.log("Processing Card Payment Payment of rs:", amount)
    }
    refund(amount: number): void {
        console.log("Refunding Card Payment Payment of Rs:", amount)
    }
}

class NetBankingPayment extends Payment {
    pay(amount: number): void {
        console.log("Processing NetBanking Payment Payment of rs:", amount)
    }
    refund(amount: number): void {
        console.log("Refunding NetBanking Payment Payment of Rs:", amount)
    }
}

class PaymentService {
    constructor(private readonly payment:Payment){}
    pay(amount:number){
         this.payment.pay(amount)
         this.payment.printPaymentReceipt(amount)
    }
    refund(amount:number){
        this.payment.refund(amount)
        this.payment.printRefundReceipt(amount)
    }

}

const upi = new UPIPayment()
const cardPayment = new CardPayment()
const netBanking = new NetBankingPayment()

const payment = new PaymentService(netBanking)
payment.pay(1000);
payment.refund(2222);

// interface IPaymentProcessor {
//     processPayment(payment:Payment,amount:number):void;
// }

// class Payment2 implements IPaymentProcessor {
//     processPayment(payment: Payment, amount: number): void {
//         payment.pay(amount)
//     }
// }

// const payment2 = new Payment2()
// payment2.processPayment(upi,2000)