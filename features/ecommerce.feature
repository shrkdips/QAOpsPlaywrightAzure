Feature: Ecommerce Validations
@Regression
  Scenario: Placing the Order
    Given login to ecommerce application with "ssp@gmail.com" and "Ssp@12345"
    When Add "ZARA COAT 3" item to cart
    Then Verify "ZARA COAT 3" is displayed in the cart
    When Enter valid details and place order
    Then Verify order is displayed in the order history page

@ErrorValidations
  Scenario Outline: Placing the Order
    Given login to Ecommerce2 application with "<username>" and "<password>"
    Then Verify error message is displayed

    Examples:
    | username      | password |
    | ssp@gmail.com | learning |
    | ssp@yahoo.com | larning1 |