Feature: Ecommerce Validations
@ErrorValidations
  Scenario Outline: Placing the Order
    Given login to Ecommerce2 application with "<username>" and "<password>"
    Then Verify error message is displayed

    Examples:
    | username      | password |
    | ssp@gmail.com | learning |
    | ssp@yahoo.com | larning1 |