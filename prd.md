# PRD - ShortenIt

## 1. Product Overview
ShortenIt is a high-performance, full-stack web application designed to transform long, unwieldy URLs into condensed, shareable links.
A URL shortener acts as a proxy; it maps a unique "short code" to a destination URL. This is essential for modern digital communication where character limits (social media), aesthetic cleanliness, and link tracking are critical for marketing and user experience.

## 2. Product Goals
- **Efficiency**: Generate unique short links in under 200ms.
- **Reliability**: Ensure 301/302 redirection is seamless and persistent.
- **Accessibility**: Provide a "no-friction" UI for instant shortening.
- **Insight**: Provide basic telemetry (click counts) to help users understand link engagement.

## 3. Target Users
- **Marketers**: Sharing clean links in campaigns and tracking reach.
- **Developers**: Integrating short links into automated notifications or SMS.
- **General Users**: Sharing long academic or news links on social media platforms.

## 4. Core Features
### 4.1 URL Shortening
Users input a valid URL. The system validates the syntax and generates a unique base-62 short code.
### 4.2 Redirect System
The backend intercepts requests to `domain.com/<short_code>`, looks up the original URL in PostgreSQL, increments the click counter, and issues a HTTP 302 Found redirect.
### 4.3 Link Analytics
For every generated link, the system maintains a `click_count`. Users can view a simple dashboard or card showing how many times their link has been accessed.
### 4.4 Copy to Clipboard
A one-click interaction allowing users to copy the generated URL to their system clipboard instantly.
### 4.5 Expiration System (Optional)
Users can optionally set a TTL (Time-to-Live). Once the expiration timestamp passes, the short code becomes invalid (returns 404).

## 5. User Flow
1. **Landing**: User visits the React-based homepage.
2. **Input**: User pastes a long URL into the primary input field.
3. **Action**: User clicks "Shorten."
4. **Generation**: React calls the Django API; the API stores the URL and returns a JSON response with the short code.
5. **Reception**: The UI displays the new short link with a "Copy" button.
6. **Usage**: A third party clicks the short link.
7. **Redirection**: Django records the hit and redirects the visitor to the destination.

## 6. System Architecture
### 6.1 Frontend (React + Vite)
- **State Management**: Local state (`useState`/`useEffect`) for form handling.
- **API Client**: Axios or Fetch to communicate with the Django backend.
- **Styling**: Tailwind CSS for a responsive, mobile-first interface.
### 6.2 Backend (Django + DRF)
- **Logic Layer**: A service to hash IDs or generate random strings for short codes.
- **Middleware**: To handle CORS and request logging.
- **Redirection Logic**: A specific view optimized for fast DB lookups.
### 6.3 Database (PostgreSQL)
- Relational storage to ensure data integrity and support for future user-account relations.

## 7. Database Schema
### Table: `urls`
| Field | Type | Description |
| :--- | :--- | :--- |
| `id` | BigInt (PK) | Unique internal identifier. |
| `original_url` | Text | The destination URL. |
| `short_code` | String(10) | Unique indexed code (e.g., "aB39z"). |
| `created_at` | DateTime | Timestamp of creation. |
| `expires_at` | DateTime | Optional expiration timestamp. |
| `click_count` | Integer | Counter initialized at 0. |

## 8. API Endpoints
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| POST | `/api/shorten/` | Accepts `original_url`, returns `short_code`. |
| GET | `/<short_code>/` | Backend redirect to the `original_url`. |
| GET | `/api/stats/<short_code>/` | Returns `click_count` and metadata. |

## 9. UI Components
- **URLInputForm**: A large centered text input with validation.
- **ShortenedURLCard**: A result display component showing the new link.
- **CopyButton**: A button with a "Copied!" feedback state.
- **AnalyticsTable**: A list view showing the user's recent links and their respective click counts.

## 10. Security Considerations
- **URL Validation**: Ensure inputs are valid URLs.
- **Malicious Links**: Future integration with Safe Browsing APIs.
- **Rate Limiting**: Prevent automated scripts from exhausting the short-code namespace.

## 11. Deployment Strategy
- **Frontend**: Vercel.
- **Backend**: Render.
- **Database**: Managed PostgreSQL.
