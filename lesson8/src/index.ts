import { ArticlesResponseDto, ArticlesSummary } from './articles/index';
import { PaymentProcessor, CardPayment, CashPayment, EWalletPayment, PaymentGateway } from './payments/index';

async function getArticlesList(): Promise<ArticlesResponseDto> {
    const response = await fetch('https://conduit-api.learnwebdriverio.com/api/articles?limit=500');
    const body = await response.json();

    return body as ArticlesResponseDto;
}

(async () => {
    console.log('--------------------Articles--------------------');
    const articlesResponse = await getArticlesList();
    const summary = new ArticlesSummary(articlesResponse);
    console.log(summary);

    console.log('--------------------Payments--------------------');

    const card = new CardPayment('1234-5678-9012-3456');
    const cash = new CashPayment();
    const wallet = new EWalletPayment('wallet-001');

    const processor1 = new PaymentProcessor(card);
    const processor2 = new PaymentProcessor(cash);
    const processor3 = new PaymentProcessor(wallet);

    processor1.printType();
    processor1.process(549.73);

    processor2.printType();
    processor2.process(215.47);

    processor3.printType();
    processor3.process(1000);
    processor3.process(-30.5);

    const gateway = new PaymentGateway();
    gateway.addProcessor(processor1);
    gateway.addProcessor(processor2);
    gateway.addProcessor(processor3);
    gateway.processPayments([1050.19, 316.45, 450]);
})();
