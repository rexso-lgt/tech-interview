# Backend + Frontend On-Site Coding Test

---

## The Product

You are building a small slice of a **Currency Exchange App** for crypto traders. The user lands on a single page that highlights cryptocurrencies with significant 24-hour price moves and lets them view prices in a preferred fiat currency.

You will build the services needed for the application, along with a minimal React frontend that consumes them.

---

## Required Tasks

### 1. Significant Movers

Build the functionality needed to return cryptocurrencies whose **24-hour price movement is significant**, meaning the price has moved by more than **+5%** or less than **-5%** over the last 24 hours.

The output should provide the information needed for a client application to display these movers.

### 2. Fiat Currency Support

Extend the solution so that a client can request prices in a selected fiat currency.

For example, a client may request prices in `USD`, `EUR`, `JPY`, or `HKD`. When a currency is specified, the returned prices should be expressed in that currency rather than the default.

### 3. Solution Quality

Implement the solution in a way that demonstrates sound engineering judgment.

We are interested in how you structure the solution, clarify assumptions, validate inputs, handle third-party API constraints, and deal with error scenarios or unexpected upstream responses.

---

## Optional (If You Have Time)

### React Frontend

Build a minimal React frontend that consumes your solution. It should:

- Display the list of significant cryptocurrency movers
- Allow the user to switch between fiat currencies, at minimum: `USD`, `EUR`, `JPY`, `HKD`

You may use any UI library, or none.

---

## Reference Material

During the session, you may refer to the CoinMarketCap API documentation:

- [CoinMarketCap API Documentation](https://coinmarketcap.com/api/documentation/v1/)

Relevant Endpoints
GET /v1/cryptocurrency/listings/latest
GET /v2/tools/price-conversion

We will provide an API key at the start of the session.

---

## API Access

We will provide you with a CoinMarketCap API key at the start of the session.

**Rate limit:** the free tier allows roughly 333 calls/day and around 10 calls/minute. This is a real constraint, so please take it into account in your design.

---