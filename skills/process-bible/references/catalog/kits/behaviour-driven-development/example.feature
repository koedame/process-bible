Feature: Free delivery
  Customers who spend enough do not pay for delivery.

  Rule: Orders of 50 euros or more are delivered free

    Scenario: An order just at the limit
      Given a basket worth 50 euros
      When the customer checks out
      Then delivery is free

    Scenario: An order just under the limit
      Given a basket worth 49 euros
      When the customer checks out
      Then delivery costs 5 euros
