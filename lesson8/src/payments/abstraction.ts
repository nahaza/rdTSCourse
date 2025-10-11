abstract class PaymentMethod {
    private type: string;

    public constructor(type: string) {
        this.type = type;
    }

    protected generatePaymentId(): string {
        return `${this.type.toUpperCase()}-${Math.random().toString(36).substring(2, 11).toUpperCase()}`;
    }

    public abstract pay(amount: number): string;

    public getType(): string {
        return this.type;
    }
}

export class CardPayment extends PaymentMethod {
    private static type = 'Card';

    public constructor(private cardNumber: string) {
        super(CardPayment.type);
    }

    public pay(amount: number): string {
        const paymentId = this.generatePaymentId();
        console.log(`Payment of ${amount} UAH made with card: ${this.cardNumber}. Payment ID: ${paymentId}`);
        console.log('------------------------------');

        return paymentId;
    }
}

export class CashPayment extends PaymentMethod {
    private static type = 'Cash';

    public constructor() {
        super(CashPayment.type);
    }

    public pay(amount: number): string {
        const paymentId = this.generatePaymentId();
        console.log(`Payment of ${amount} UAH made in cash. Payment ID: ${paymentId}`);
        console.log('------------------------------');

        return paymentId;
    }
}

export class EWalletPayment extends PaymentMethod {
    private static type = 'E-Wallet';

    public constructor(private walletId: string) {
        super(EWalletPayment.type);
    }

    public pay(amount: number): string {
        const paymentId = this.generatePaymentId();
        console.log(`Payment of ${amount} UAH made through eWallet: ${this.walletId}. Payment ID: ${paymentId}`);
        console.log('------------------------------');

        return paymentId;
    }
}

export class PaymentProcessor {
    public constructor(private method: PaymentMethod) {}

    public process(amount: number): string {
        if (amount <= 0) {
            console.log(`Amount ${amount} by ${this.method.getType()} is not allowed. It must be greater than zero.`);
            console.log('------------------------------');
            return 'No payment receipt due to invalid amount.';
        }

        return this.method.pay(amount);
    }

    public printType(): void {
        console.log(`Payment method: ${this.method.getType()}`);
    }
}

export class PaymentGateway {
    private processors: PaymentProcessor[] = [];

    public addProcessor(processor: PaymentProcessor): void {
        this.processors.push(processor);
    }

    public processPayments(amounts: number[]): void {
        for (const processor of this.processors) {
            processor.process(amounts[this.processors.indexOf(processor)] || 0);
        }
    }
}
