import { expect } from 'chai';
import { InstallationService } from '../../src/implementations/itemsToSell/installation-service';
import { ItemToSell, ServiceType } from 'src/enums';

describe('InstallationService class tests', () => {
    it('InstallationService.amount equals price * duration', () => {
        const price = 300;
        const duration = 2;
        const service = new InstallationService(1, 'Install TV', price, duration);

        expect(service.amount).to.equal(price * duration);
    });

    it('InstallationService.getInfo contains duration and price', () => {
        const price = 300;
        const duration = 2;
        const name = 'Install TV';
        const service = new InstallationService(1, name, price, duration);
        const info = service.getInfo();

        const pattern = `^Item: ${ItemToSell.Service} ${ServiceType.Installation} OnSite - ${name}, Price: ${price}, Duration: ${duration}h$`;

        expect(info).to.match(new RegExp(pattern));
    });

    it('InstallationService.getType mentions OnSite when isOnSite true', () => {
        const price = 300;
        const duration = 2;

        const service = new InstallationService(1, 'Install TV', price, duration);

        expect(service.getType()).to.include('OnSite');
    });

    it('InstallationService.getType mentions Remote when isOnSite false', () => {
        const price = 300;
        const duration = 2;
        const service = new InstallationService(1, 'Install TV', price, duration);
        service.isOnSite = false;

        expect(service.getType()).to.include('Remote');
    });
});
