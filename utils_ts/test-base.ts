import {test as base} from '@playwright/test';

interface TestDataForProducts {
    username: string;
    password: string;
    productName: string;
}

export const customtest = base.extend<{testDataForProducts: TestDataForProducts}>(
    { testDataForProducts: {
        username: "ssp@gmail.com",
        password: "Ssp@12345",
        productName: "ZARA COAT 3"
        }
    }
);