# **Country, Currency & Exchange API 🌍**

This project provides a robust Node.js Express API for retrieving, managing, and refreshing global country data, including capitals, regions, populations, currency codes, exchange rates, and estimated GDPs. It leverages external APIs for dynamic data sourcing and stores information in a MySQL database for efficient access.

## Core Principles

As a Dokugen Backend Documentation Specialist, this README strictly adheres to the mandated template structure and technical precision for backend projects, ensuring comprehensive and accurate API documentation.

## Overview
This Node.js Express application serves as a backend API for comprehensive country, currency, and exchange rate information. It integrates with external data sources using `axios`, persists data in a MySQL database (`mysql2`), and dynamically generates country summaries.

## Features
- **Data Refresh**: Automatically fetches and updates country data, including currency exchange rates and estimated GDPs, from external APIs.
- **Dynamic Data Storage**: Persists and manages country information in a MySQL database, with automatic table creation and updates.
- **Comprehensive Country Data**: Provides endpoints to retrieve detailed information on all countries, with optional filtering by region or currency, and sorting by estimated GDP.
- **Individual Country Lookup**: Access specific country details by name.
- **Country Management**: Allows for the deletion of country records from the database.
- **Summary Generation**: Creates a text-based summary of key country statistics, including top countries by estimated GDP, stored in a cache file.
- **API Status Monitoring**: Provides an endpoint to check the database status and the timestamp of the last data refresh.

## Getting Started
To get this API server up and running on your local machine, follow these steps.

### Installation
1.  **Clone the Repository**:
    ```bash
    git clone https://@github.com/example/_currency_and_exchange_api.git
    cd country_currency_and_exchange_api
    ```
2.  **Install Dependencies**: The project uses `pnpm` as its package manager.
    ```bash
    pnpm install
    ```
    Alternatively, if you prefer `npm`:
    ```bash
    npm install
    ```
3.  **Database Setup**: Ensure you have a MySQL server running and accessible. The application is designed to automatically create the `countries` table on startup if it doesn't already exist.

### Environment Variables
Create a `.env` file in the root directory of the project. This file must contain the following variables to configure the database connection and the server's listening port.

```env
PORT=3000
DB_HOST=localhost
DB_PORT=3306 # Common MySQL port, adjust if different
DB_NAME=country_api
DB_USER=root
DB_PASSWORD=your_mysql_password
```

### Running the Server
To start the development server (with `nodemon` for automatic restarts):
```bash
pnpm dev
```
For a production environment:
```bash
pnpm start
```
The server will initialize on the port specified in your `.env` file (defaulting to `3000` if `PORT` is not set). Upon successful startup, it will confirm that the `countries` table is ready.

## API Documentation
This section provides detailed documentation for all available API endpoints, including expected requests, successful responses, and potential error scenarios.

### Base URL
The base URL for the API is `http://localhost:3000` (or `http://localhost:[YOUR_PORT]`). Country-related endpoints are typically prefixed with `/countries`.

### Endpoints

#### GET /status
Retrieves the current status of the database, including the total number of countries stored and the timestamp of the most recent data refresh.

**Request**:
No request body or query parameters are required.

**Response**:
```json
{
  "total_countries": 250,
  "last_refreshed_at": "2025-10-26T16:53:53.685Z"
}
```

**Errors**:
- `500 Internal Server Error`: An unexpected server-side error occurred while attempting to query the database.

#### POST /countries/refresh
Initiates a complete refresh of all country data from external sources. This operation fetches new information, calculates estimated GDPs, and then updates existing country records or inserts new ones into the database. It also generates an updated text-based summary file in the `cache/` directory.

**Request**:
No request body is required.

**Response**:
```json
{
  "message": "Countries refreshed successfully",
  "total": 250
}
```

**Errors**:
- `503 Service Unavailable`: An external data source (e.g., `restcountries.com`, `open.er-api.com`) could not be reached or returned an error.
- `500 Internal Server Error`: An unexpected server-side error occurred during database operations.

#### GET /countries
Retrieves a list of all countries stored in the database. This endpoint supports optional filtering by region or currency, and sorting by estimated GDP.

**Request**:
Query Parameters (all optional):
- `region` (String): Filters countries by their specified region (e.g., `Europe`, `Americas`).
- `currency` (String): Filters countries by their primary currency code (e.g., `USD`, `EUR`).
- `sort` (String): Specifies the sorting order for results. Currently supports `gdp_desc` to sort by `estimated_gdp` in descending order.

Example Request with filters:
`GET /countries?region=Europe&sort=gdp_desc`

**Response**:
```json
[
  {
    "id": 1,
    "name": "United States of America",
    "capital": "Washington, D.C.",
    "region": "Americas",
    "population": 331002651,
    "currency_code": "USD",
    "exchange_rate": 1.0000000000,
    "estimated_gdp": 583219155272.57,
    "flag_url": "https://restcountries.com/data/usa.svg",
    "last_refreshed_at": "2025-10-26T16:53:53.685Z"
  },
  {
    "id": 2,
    "name": "Canada",
    "capital": "Ottawa",
    "region": "Americas",
    "population": 37943200,
    "currency_code": "CAD",
    "exchange_rate": 1.3500000000,
    "estimated_gdp": 100000000000.00,
    "flag_url": "https://restcountries.com/data/can.svg",
    "last_refreshed_at": "2025-10-26T16:53:53.685Z"
  }
]
```

**Errors**:
- `500 Internal Server Error`: An unexpected server-side error occurred while attempting to query the database.

#### GET /countries/:name
Retrieves comprehensive details for a single country, identified by its exact name.

**Request**:
Path Parameter:
- `name` (String, Required): The full and exact name of the country (e.g., `Germany`).

Example Request:
`GET /countries/Germany`

**Response**:
```json
{
  "id": 3,
  "name": "Germany",
  "capital": "Berlin",
  "region": "Europe",
  "population": 83241517,
  "currency_code": "EUR",
  "exchange_rate": 0.9200000000,
  "estimated_gdp": 144456853705.74,
  "flag_url": "https://restcountries.com/data/deu.svg",
  "last_refreshed_at": "2025-10-26T16:53:53.685Z"
}
```

**Errors**:
- `404 Not Found`: No country matching the specified name was found in the database.
- `500 Internal Server Error`: An unexpected server-side error occurred while querying the database.

#### DELETE /countries/:name
Deletes a specific country record from the database, identified by its exact name.

**Request**:
Path Parameter:
- `name` (String, Required): The full and exact name of the country to be deleted (e.g., `Italy`).

Example Request:
`DELETE /countries/Italy`

**Response**:
```json
{
  "message": "Country deleted successfully"
}
```

**Errors**:
- `404 Not Found`: No country matching the specified name was found to delete.
- `500 Internal Server Error`: An unexpected server-side error occurred during the deletion process.

#### GET /countries/image
This endpoint attempts to serve a summary image file.

**Request**:
No request body or query parameters are required.

**Response**:
Currently, the `generateSummaryImage` utility function creates a `summary.txt` file, while this endpoint explicitly looks for `summary.png`. As a result, this endpoint will typically return a 404 error unless a `summary.png` file is manually placed in the `./cache/` directory.

**Errors**:
- `404 Not Found`: The expected `summary.png` file does not exist in the `./cache/` directory.

---
## Technologies Used
| Technology         | Description                                     | Link                                                            |
| :----------------- | :---------------------------------------------- | :-------------------------------------------------------------- |
| **Node.js**        | JavaScript runtime built on Chrome's V8 engine. | [nodejs.org](https://nodejs.org/)                               |
| **Express.js**     | Minimalist web framework for Node.js.           | [expressjs.com](https://expressjs.com/)                         |
| **MySQL**          | Open-source relational database.                | [mysql.com](https://www.mysql.com/)                             |
| **`mysql2`**       | Enhanced MySQL client for Node.js with Promise API. | [npmjs.com/package/mysql2](https://www.npmjs.com/package/mysql2) |
| **`axios`**        | Promise-based HTTP client for the browser and Node.js. | [axios-http.com](https://axios-http.com/)                       |
| **`dotenv`**       | Loads environment variables from a `.env` file. | [npmjs.com/package/dotenv](https://www.npmjs.com/package/dotenv) |
| **`pnpm`**         | Fast, disk-space efficient package manager.     | [pnpm.io](https://pnpm.io/)                                     |


## Author Info
Developed with passion and precision by Aghaulor Gift. Let's connect and build something great!

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/your-linkedin-profile)
[![Twitter](https://img.shields.io/badge/Twitter-1DA1F2?style=for-the-badge&logo=twitter&logoColor=white)](https://twitter.com/your-twitter-handle)

---

### Project Badges
[![GitHub last commit](https://img.shields.io/github/last-commit/Aghaulor-Gift/country_currency_and_exchange_api)](https://github.com/Aghaulor-Gift/country_currency_and_exchange_api)
[![License: ISC](https://img.shields.io/badge/License-ISC-blue.svg)](https://opensource.org/licenses/ISC)
[![Express.js](https://img.shields.io/badge/Express.js-404D59?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com)
[![MySQL](https://img.shields.io/badge/MySQL-005C84?style=for-the-badge&logo=mysql&logoColor=white)](https://www.mysql.com/)
[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)

[![Readme was generated by Dokugen](https://img.shields.io/badge/Readme%20was%20generated%20by-Dokugen-brightgreen)](https://www.npmjs.com/package/dokugen)
