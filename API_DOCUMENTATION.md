# Trading API Documentation

**Version:** 1.0  
**Base URL:** `https://wallstreetfuturepro.com/api`  
**Authentication:** Bearer Token (Laravel Sanctum)

---

## Table of Contents

1. [Authentication](#authentication)
2. [Spot Trading APIs](#spot-trading-apis)
3. [Futures Trading APIs](#futures-trading-apis)
4. [Error Responses](#error-responses)
5. [Status Codes](#status-codes)

---

## Authentication

All API endpoints require authentication using Laravel Sanctum Bearer tokens.

### Headers Required:
```
Authorization: Bearer {your_token}
Accept: application/json
Content-Type: application/json
```

### Getting a Token:
1. Login via `/api/login` endpoint
2. Receive token in response
3. Include token in `Authorization` header for subsequent requests

---

## Spot Trading APIs

### 1. Place Order

**Endpoint:** `POST /api/user/order/save/{symbol}`

**Description:** Place a limit, market, or stop-limit order for spot trading.

**URL Parameters:**
- `symbol` (string, required) - Trading pair symbol (e.g., `BTC_USDT`, `ETH_USDT`)

**Request Body:**
```json
{
  "rate": 96000.00,
  "amount": 0.001,
  "order_side": 1,
  "order_type": 1,
  "stop_rate": 95000.00
}
```

**Parameters:**
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `rate` | numeric | Yes | Order price (ignored for market orders) |
| `amount` | numeric | Yes | Order amount in base currency |
| `order_side` | integer | Yes | `1` = Buy, `2` = Sell |
| `order_type` | integer | Yes | `1` = Limit, `2` = Market, `3` = Stop Limit |
| `stop_rate` | numeric | Conditional | Required if `order_type` = 3 (Stop Limit) |

**Response (Success):**
```json
{
  "remark": "order_opened",
  "status": "success",
  "message": {
    "success": ["Your order open successfully"]
  },
  "data": {
    "wallet_balance": "9514.5626",
    "order": {
      "id": 123,
      "trx": "ABC123XYZ",
      "user_id": 1,
      "pair_id": 107,
      "order_side": 1,
      "order_type": 1,
      "rate": "96000.00000000",
      "amount": "0.00100000",
      "price": "96000.00000000",
      "total": "96.00000000",
      "charge": "0.09600000",
      "status": 0,
      "filled_amount": "0.00000000",
      "filed_percentage": 0,
      "created_at": "2025-11-16T10:00:00.000000Z"
    },
    "pair_symbol": "BTC_USDT"
  }
}
```

**Response (Error):**
```json
{
  "remark": "validation_error",
  "status": "error",
  "message": {
    "error": ["Pair not found"]
  }
}
```

---

### 2. Cancel Order

**Endpoint:** `POST /api/user/order/cancel/{id}`

**Description:** Cancel an open or pending order.

**URL Parameters:**
- `id` (integer, required) - Order ID

**Response (Success):**
```json
{
  "remark": "order_canceled",
  "status": "success",
  "message": {
    "success": ["Order canceled successfully"]
  }
}
```

---

### 3. Get Open Orders

**Endpoint:** `GET /api/user/order/open`

**Description:** Retrieve all open orders for the authenticated user.

**Query Parameters:**
- `currency` (string, optional) - Filter by currency symbol (e.g., `BTC`, `USDT`)
- `order_side` (integer, optional) - Filter by side: `1` = Buy, `2` = Sell
- `order_type` (integer, optional) - Filter by type: `1` = Limit, `2` = Market, `3` = Stop Limit
- `search` (string, optional) - Search by pair symbol, coin symbol, or market currency

**Response:**
```json
{
  "remark": "order_list",
  "status": "success",
  "message": {
    "success": ["Open orders"]
  },
  "data": {
    "orders": {
      "data": [
        {
          "id": 123,
          "trx": "ABC123XYZ",
          "pair": {
            "id": 107,
            "symbol": "BTC_USDT",
            "coin": {
              "symbol": "BTC"
            },
            "market": {
              "currency": {
                "symbol": "USDT"
              }
            }
          },
          "order_side": 1,
          "order_type": 1,
          "rate": "96000.00000000",
          "amount": "0.00100000",
          "total": "96.00000000",
          "status": 0,
          "filled_amount": "0.00000000",
          "created_at": "2025-11-16T10:00:00.000000Z"
        }
      ],
      "current_page": 1,
      "per_page": 15,
      "total": 1
    }
  }
}
```

---

### 4. Get Completed Orders

**Endpoint:** `GET /api/user/order/completed`

**Description:** Retrieve all completed orders.

**Query Parameters:** Same as Open Orders

**Response:** Same format as Open Orders

---

### 5. Get Canceled Orders

**Endpoint:** `GET /api/user/order/canceled`

**Description:** Retrieve all canceled orders.

**Query Parameters:** Same as Open Orders

**Response:** Same format as Open Orders

---

### 6. Get Pending Orders

**Endpoint:** `GET /api/user/order/pending`

**Description:** Retrieve all pending stop-limit orders.

**Query Parameters:** Same as Open Orders

**Response:** Same format as Open Orders

---

### 7. Get Trade History

**Endpoint:** `GET /api/user/trade/history`

**Description:** Retrieve trade execution history (filled orders).

**Query Parameters:**
- `trade_side` (integer, optional) - Filter by side: `1` = Buy, `2` = Sell
- `search` (string, optional) - Search by pair symbol, coin symbol, or market currency

**Response:**
```json
{
  "remark": "trade_history",
  "status": "success",
  "message": {
    "success": ["Trade history"]
  },
  "data": {
    "trades": {
      "data": [
        {
          "id": 456,
          "trader_id": 1,
          "pair_id": 107,
          "trade_side": 1,
          "order_id": 123,
          "rate": "96000.00000000",
          "amount": "0.00100000",
          "total": "96.00000000",
          "charge": "0.09600000",
          "order": {
            "pair": {
              "symbol": "BTC_USDT",
              "coin": {
                "symbol": "BTC"
              },
              "market": {
                "currency": {
                  "symbol": "USDT"
                }
              }
            }
          },
          "created_at": "2025-11-16T10:00:00.000000Z"
        }
      ],
      "current_page": 1,
      "per_page": 15,
      "total": 1
    }
  }
}
```

---

## Futures Trading APIs

### 1. Place Futures Order

**Endpoint:** `POST /api/user/future/trade/order`

**Description:** Place a futures order (long/short) with leverage.

**Request Body:**
```json
{
  "pair_id": 120,
  "leverage": 10,
  "margin_mode": 1,
  "rate": 3216.50,
  "size": 0.1,
  "size_coin": 1,
  "order_side": 1,
  "order_type": 1,
  "stop_rate": 3200.00
}
```

**Parameters:**
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `pair_id` | integer | Yes | Trading pair ID |
| `leverage` | integer | Yes | Leverage multiplier (e.g., 10, 20, 50) |
| `margin_mode` | integer | Yes | `1` = Isolated, `2` = Cross |
| `rate` | numeric | Yes | Order price |
| `size` | numeric | Yes | Order size |
| `size_coin` | integer | Optional | `1` = Size in USDT, `2` = Size in base coin |
| `order_side` | integer | Yes | `1` = Buy/Long, `2` = Sell/Short |
| `order_type` | integer | Optional | `1` = Limit, `2` = Market, `3` = Stop Limit |
| `stop_rate` | numeric | Conditional | Required if `order_type` = 3 |

**Response (Success):**
```json
{
  "status": "success",
  "message": "Your order open successfully",
  "data": {
    "wallet_balance": "9989.7066",
    "order": {
      "id": 789,
      "user_id": 1,
      "pair_id": 120,
      "future_trade_config_id": 5,
      "order_side": 1,
      "type": 1,
      "rate": "3216.5000000",
      "size": "0.10000000",
      "remaining_size": "0.10000000",
      "margin": "0.03216500",
      "remaining_margin": "0.03216500",
      "leverage": 10,
      "coin_amount": "0.00003110",
      "remaining_coin_amount": "0.00003110",
      "status": 0,
      "created_at": "2025-11-16T10:00:00.000000Z"
    },
    "pair_symbol": "ETH_USDT"
  }
}
```

---

### 2. Cancel Futures Order

**Endpoint:** `POST /api/user/future/trade/order/cancel/{id}`

**Description:** Cancel a pending futures queue order.

**URL Parameters:**
- `id` (integer, required) - Future queue order ID

**Response (Success):**
```json
{
  "status": "success",
  "message": "Order canceled successfully"
}
```

---

### 3. Get Open Positions

**Endpoint:** `GET /api/user/future/trade/positioned`

**Description:** Retrieve all open futures positions.

**Response:**
```json
{
  "status": "success",
  "data": {
    "positions": [
      {
        "id": 456,
        "user_id": 1,
        "future_trade_config_id": 5,
        "order_side": 1,
        "rate": "3216.5000000",
        "size": "0.10000000",
        "margin": "0.03216500",
        "leverage": 10,
        "coin_amount": "0.00003110",
        "liquidation_rate": "2894.8500000",
        "pnl": "0.00000000",
        "status": 1,
        "created_at": "2025-11-16T10:00:00.000000Z",
        "futureTradeConfig": {
          "coinPair": {
            "symbol": "ETH_USDT"
          }
        }
      }
    ]
  }
}
```

---

### 4. Get Pending Queue Orders

**Endpoint:** `GET /api/user/future/trade/pending-queue`

**Description:** Retrieve all pending futures queue orders.

**Response:**
```json
{
  "status": "success",
  "data": {
    "orders": [
      {
        "id": 789,
        "user_id": 1,
        "pair_id": 120,
        "order_side": 1,
        "rate": "3216.5000000",
        "size": "0.10000000",
        "remaining_size": "0.10000000",
        "margin": "0.03216500",
        "leverage": 10,
        "coin_amount": "0.00003110",
        "remaining_coin_amount": "0.00003110",
        "status": 0,
        "created_at": "2025-11-16T10:00:00.000000Z"
      }
    ]
  }
}
```

---

### 5. Get Futures Order History

**Endpoint:** `GET /api/user/future/trade/order/history`

**Description:** Retrieve historical futures orders (all statuses).

**Response:** Same format as Pending Queue Orders

---

### 6. Get Futures Trade History

**Endpoint:** `GET /api/user/future/trade/trading/history`

**Description:** Retrieve futures trade execution history.

**Response:**
```json
{
  "status": "success",
  "data": {
    "trades": [
      {
        "id": 999,
        "user_id": 1,
        "future_order_id": 456,
        "future_trade_config_id": 5,
        "trade_side": 1,
        "rate": "3216.5000000",
        "amount": "0.00003110",
        "charge": "0.00001000",
        "created_at": "2025-11-16T10:00:00.000000Z"
      }
    ]
  }
}
```

---

## Error Responses

All error responses follow this format:

```json
{
  "remark": "error_code",
  "status": "error",
  "message": {
    "error": ["Error message here"]
  }
}
```

### Common Error Codes:

- `validation_error` - Request validation failed
- `unauthorized` - Authentication token missing or invalid
- `insufficient_balance` - Not enough balance for the order
- `pair_not_found` - Trading pair does not exist
- `order_not_found` - Order ID not found
- `invalid_leverage` - Leverage value out of allowed range
- `margin_mode_conflict` - Cannot mix isolated and cross margin modes

---

## Status Codes

### Order Status (Spot):
- `0` = Open
- `1` = Completed
- `2` = Canceled
- `3` = Pending (Stop Limit)

### Order Side:
- `1` = Buy
- `2` = Sell

### Order Type:
- `1` = Limit
- `2` = Market
- `3` = Stop Limit

### Futures Order Status:
- `0` = Open (in queue)
- `1` = Positioned (active position)
- `2` = Completed
- `3` = Canceled
- `4` = Liquidated

### Margin Mode:
- `1` = Isolated
- `2` = Cross

---

## Notes

1. **Immediate Matching:** Orders are matched immediately upon submission if they cross the order book or are market orders. No need to wait for cron jobs.

2. **External Liquidity:** The system integrates with Binance for external liquidity. Orders that don't match internally will automatically fill against Binance order book if the price crosses.

3. **Rate Limits:** Be mindful of API rate limits. Excessive requests may result in temporary blocking.

4. **Precision:** All numeric values should be sent with appropriate decimal precision. Prices typically support up to 8 decimal places.

5. **Market Orders:** For market orders, the `rate` field is still required but will be ignored. The system uses the current market price.

---

## Support

For API support or questions, please contact your platform administrator.

**Document Version:** 1.0  
**Last Updated:** November 16, 2025

