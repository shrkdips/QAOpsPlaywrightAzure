const base = require('@playwright/test');

exports.customtest = base.test.extend(
    { testDataForProducts: {
        username: "ssp@gmail.com",
        password: "Ssp@12345",
        productName: "ZARA COAT 3"
        }
    }
);