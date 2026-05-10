# Postman Collection — AI Social Media Content SaaS API

> **Base URL:** `http://localhost:5000`
> **Auth:** All protected routes require a valid session cookie from Better-auth. Sign in first, then use the cookie automatically in Postman.

---

## How to Import

1. Copy the JSON block below
2. Open Postman → **Import** → **Raw text** → Paste → **Continue**
3. Set the `base_url` collection variable to `http://localhost:5000`
4. Run **Sign In** first — Postman will store your session cookie automatically

---

## Postman Collection JSON

```json
{
  "info": {
    "name": "AI Social Media Content SaaS",
    "description": "Complete API collection for the AI Social Media Content SaaS backend",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "variable": [
    { "key": "base_url", "value": "http://localhost:5000", "type": "string" },
    { "key": "session_token", "value": "", "type": "string" }
  ],
  "item": [
    {
      "name": "🔍 Health",
      "item": [
        {
          "name": "Health Check",
          "request": {
            "method": "GET",
            "url": "{{base_url}}/health"
          }
        },
        {
          "name": "API Root",
          "request": {
            "method": "GET",
            "url": "{{base_url}}/"
          }
        }
      ]
    },
    {
      "name": "🔐 Auth (Better-auth)",
      "item": [
        {
          "name": "Sign Up",
          "request": {
            "method": "POST",
            "header": [{ "key": "Content-Type", "value": "application/json" }],
            "url": "{{base_url}}/api/auth/sign-up/email",
            "body": {
              "mode": "raw",
              "raw": "{\n  \"name\": \"John Doe\",\n  \"email\": \"john@example.com\",\n  \"password\": \"Password@123\"\n}"
            }
          }
        },
        {
          "name": "Sign In",
          "request": {
            "method": "POST",
            "header": [{ "key": "Content-Type", "value": "application/json" }],
            "url": "{{base_url}}/api/auth/sign-in/email",
            "body": {
              "mode": "raw",
              "raw": "{\n  \"email\": \"john@example.com\",\n  \"password\": \"Password@123\"\n}"
            }
          }
        },
        {
          "name": "Sign In (Admin)",
          "request": {
            "method": "POST",
            "header": [{ "key": "Content-Type", "value": "application/json" }],
            "url": "{{base_url}}/api/auth/sign-in/email",
            "body": {
              "mode": "raw",
              "raw": "{\n  \"email\": \"admin@aicontent.com\",\n  \"password\": \"Admin@123456\"\n}"
            }
          }
        },
        {
          "name": "Get Session",
          "request": {
            "method": "GET",
            "url": "{{base_url}}/api/auth/get-session"
          }
        },
        {
          "name": "Sign Out",
          "request": {
            "method": "POST",
            "url": "{{base_url}}/api/auth/sign-out"
          }
        },
        {
          "name": "Update Profile",
          "request": {
            "method": "POST",
            "header": [{ "key": "Content-Type", "value": "application/json" }],
            "url": "{{base_url}}/api/auth/update-user",
            "body": {
              "mode": "raw",
              "raw": "{\n  \"name\": \"Jane Doe\",\n  \"image\": \"https://example.com/avatar.jpg\"\n}"
            }
          }
        },
        {
          "name": "Change Password",
          "request": {
            "method": "POST",
            "header": [{ "key": "Content-Type", "value": "application/json" }],
            "url": "{{base_url}}/api/auth/change-password",
            "body": {
              "mode": "raw",
              "raw": "{\n  \"currentPassword\": \"Password@123\",\n  \"newPassword\": \"NewPassword@456\",\n  \"revokeOtherSessions\": true\n}"
            }
          }
        },
        {
          "name": "Forgot Password",
          "request": {
            "method": "POST",
            "header": [{ "key": "Content-Type", "value": "application/json" }],
            "url": "{{base_url}}/api/auth/request-password-reset",
            "body": {
              "mode": "raw",
              "raw": "{\n  \"email\": \"john@example.com\",\n  \"redirectTo\": \"http://localhost:3000/reset-password\"\n}"
            }
          }
        },
        {
          "name": "Reset Password",
          "request": {
            "method": "POST",
            "header": [{ "key": "Content-Type", "value": "application/json" }],
            "url": "{{base_url}}/api/auth/reset-password",
            "body": {
              "mode": "raw",
              "raw": "{\n  \"token\": \"RESET_TOKEN_FROM_EMAIL\",\n  \"newPassword\": \"NewPassword@123\"\n}"
            }
          }
        },
        {
          "name": "Send Verification Email",
          "request": {
            "method": "POST",
            "header": [{ "key": "Content-Type", "value": "application/json" }],
            "url": "{{base_url}}/api/auth/send-verification-email",
            "body": {
              "mode": "raw",
              "raw": "{\n  \"email\": \"john@example.com\",\n  \"callbackURL\": \"http://localhost:3000/dashboard\"\n}"
            }
          }
        },
        {
          "name": "List Sessions",
          "request": {
            "method": "GET",
            "url": "{{base_url}}/api/auth/list-sessions"
          }
        },
        {
          "name": "Revoke Session",
          "request": {
            "method": "POST",
            "header": [{ "key": "Content-Type", "value": "application/json" }],
            "url": "{{base_url}}/api/auth/revoke-session",
            "body": {
              "mode": "raw",
              "raw": "{\n  \"token\": \"SESSION_TOKEN_HERE\"\n}"
            }
          }
        },
        {
          "name": "Delete Account",
          "request": {
            "method": "POST",
            "header": [{ "key": "Content-Type", "value": "application/json" }],
            "url": "{{base_url}}/api/auth/delete-user",
            "body": {
              "mode": "raw",
              "raw": "{\n  \"password\": \"Password@123\",\n  \"callbackURL\": \"http://localhost:3000\"\n}"
            }
          }
        }
      ]
    },
    {
      "name": "🤖 AI — Generate",
      "item": [
        {
          "name": "Generate Caption",
          "request": {
            "method": "POST",
            "header": [{ "key": "Content-Type", "value": "application/json" }],
            "url": "{{base_url}}/api/ai/generate/caption",
            "body": {
              "mode": "raw",
              "raw": "{\n  \"topic\": \"New product launch for eco-friendly water bottles\",\n  \"platform\": \"instagram\",\n  \"tone\": \"inspirational\",\n  \"length\": \"medium\",\n  \"hashtags\": true,\n  \"audience\": \"eco-conscious millennials\",\n  \"cta\": \"Shop now and join the green revolution!\"\n}"
            }
          }
        },
        {
          "name": "Generate Blog Post",
          "request": {
            "method": "POST",
            "header": [{ "key": "Content-Type", "value": "application/json" }],
            "url": "{{base_url}}/api/ai/generate/blog",
            "body": {
              "mode": "raw",
              "raw": "{\n  \"title\": \"10 Social Media Tips for Small Businesses in 2025\",\n  \"tone\": \"professional\",\n  \"keywords\": [\"social media\", \"small business\", \"growth\"],\n  \"wordCount\": 800,\n  \"targetAudience\": \"small business owners\"\n}"
            }
          }
        },
        {
          "name": "Generate Hashtags",
          "request": {
            "method": "POST",
            "header": [{ "key": "Content-Type", "value": "application/json" }],
            "url": "{{base_url}}/api/ai/generate/hashtags",
            "body": {
              "mode": "raw",
              "raw": "{\n  \"topic\": \"Morning yoga routine for beginners\",\n  \"platform\": \"instagram\",\n  \"count\": 20,\n  \"niche\": \"fitness\"\n}"
            }
          }
        },
        {
          "name": "Rewrite Content",
          "request": {
            "method": "POST",
            "header": [{ "key": "Content-Type", "value": "application/json" }],
            "url": "{{base_url}}/api/ai/generate/rewrite",
            "body": {
              "mode": "raw",
              "raw": "{\n  \"content\": \"Our product is good. It helps people. You should buy it.\",\n  \"platform\": \"linkedin\",\n  \"style\": \"Make it more compelling and professional\",\n  \"preserveMeaning\": true\n}"
            }
          }
        },
        {
          "name": "Change Tone",
          "request": {
            "method": "POST",
            "header": [{ "key": "Content-Type", "value": "application/json" }],
            "url": "{{base_url}}/api/ai/generate/tone",
            "body": {
              "mode": "raw",
              "raw": "{\n  \"content\": \"We are releasing a new feature next week. It will improve your workflow.\",\n  \"targetTone\": \"persuasive\",\n  \"platform\": \"twitter\"\n}"
            }
          }
        },
        {
          "name": "Generate Content Calendar (PRO+)",
          "request": {
            "method": "POST",
            "header": [{ "key": "Content-Type", "value": "application/json" }],
            "url": "{{base_url}}/api/ai/generate/calendar",
            "body": {
              "mode": "raw",
              "raw": "{\n  \"topic\": \"Sustainable living and eco-friendly products\",\n  \"platform\": \"instagram\",\n  \"duration\": 7,\n  \"postsPerDay\": 1,\n  \"tone\": \"inspirational\",\n  \"goals\": \"Increase brand awareness and engagement\"\n}"
            }
          }
        },
        {
          "name": "Run Full Workflow (PRO+)",
          "request": {
            "method": "POST",
            "header": [{ "key": "Content-Type", "value": "application/json" }],
            "url": "{{base_url}}/api/ai/workflow/run",
            "body": {
              "mode": "raw",
              "raw": "{\n  \"topic\": \"Launch of our new AI writing tool\",\n  \"platform\": \"instagram\",\n  \"tone\": \"professional\",\n  \"audience\": \"content creators and marketers\",\n  \"includeHashtags\": true,\n  \"includeCTA\": true\n}"
            }
          }
        },
        {
          "name": "Get AI Generation History",
          "request": {
            "method": "GET",
            "url": {
              "raw": "{{base_url}}/api/ai/history?page=1&limit=20",
              "query": [
                { "key": "page", "value": "1" },
                { "key": "limit", "value": "20" },
                { "key": "type", "value": "", "disabled": true }
              ]
            }
          }
        }
      ]
    },
    {
      "name": "💬 AI — Chat",
      "item": [
        {
          "name": "Create New Chat",
          "request": {
            "method": "POST",
            "header": [{ "key": "Content-Type", "value": "application/json" }],
            "url": "{{base_url}}/api/ai/chat",
            "body": {
              "mode": "raw",
              "raw": "{}"
            }
          }
        },
        {
          "name": "List My Chats",
          "request": {
            "method": "GET",
            "url": "{{base_url}}/api/ai/chat"
          }
        },
        {
          "name": "Get Chat by ID",
          "request": {
            "method": "GET",
            "url": "{{base_url}}/api/ai/chat/CHAT_ID_HERE"
          }
        },
        {
          "name": "Send Message (SSE Stream)",
          "request": {
            "method": "POST",
            "header": [
              { "key": "Content-Type", "value": "application/json" },
              { "key": "Accept", "value": "text/event-stream" }
            ],
            "url": "{{base_url}}/api/ai/chat/CHAT_ID_HERE/message",
            "body": {
              "mode": "raw",
              "raw": "{\n  \"message\": \"Help me write a compelling Instagram bio for a fitness coach\"\n}"
            }
          }
        },
        {
          "name": "Delete Chat",
          "request": {
            "method": "DELETE",
            "url": "{{base_url}}/api/ai/chat/CHAT_ID_HERE"
          }
        }
      ]
    },
    {
      "name": "👤 Users",
      "item": [
        {
          "name": "Get My Profile",
          "request": {
            "method": "GET",
            "url": "{{base_url}}/api/users/me"
          }
        },
        {
          "name": "Update My Profile",
          "request": {
            "method": "PUT",
            "header": [{ "key": "Content-Type", "value": "application/json" }],
            "url": "{{base_url}}/api/users/me",
            "body": {
              "mode": "raw",
              "raw": "{\n  \"name\": \"Jane Doe\",\n  \"image\": \"https://example.com/avatar.jpg\"\n}"
            }
          }
        },
        {
          "name": "Get Usage Stats",
          "request": {
            "method": "GET",
            "url": "{{base_url}}/api/users/me/usage"
          }
        },
        {
          "name": "Delete My Account",
          "request": {
            "method": "DELETE",
            "url": "{{base_url}}/api/users/me"
          }
        }
      ]
    },
    {
      "name": "📄 Templates",
      "item": [
        {
          "name": "List Templates",
          "request": {
            "method": "GET",
            "url": {
              "raw": "{{base_url}}/api/templates?page=1&limit=20",
              "query": [
                { "key": "page", "value": "1" },
                { "key": "limit", "value": "20" },
                { "key": "public", "value": "true", "disabled": true }
              ]
            }
          }
        },
        {
          "name": "Get Template by ID",
          "request": {
            "method": "GET",
            "url": "{{base_url}}/api/templates/TEMPLATE_ID_HERE"
          }
        },
        {
          "name": "Create Template",
          "request": {
            "method": "POST",
            "header": [{ "key": "Content-Type", "value": "application/json" }],
            "url": "{{base_url}}/api/templates",
            "body": {
              "mode": "raw",
              "raw": "{\n  \"name\": \"Product Launch Caption\",\n  \"description\": \"Template for product launch announcements\",\n  \"type\": \"CAPTION\",\n  \"prompt\": \"Write an exciting product launch caption for {product_name} targeting {audience}. Include 3 emojis and a call to action.\",\n  \"isPublic\": false\n}"
            }
          }
        },
        {
          "name": "Update Template",
          "request": {
            "method": "PUT",
            "header": [{ "key": "Content-Type", "value": "application/json" }],
            "url": "{{base_url}}/api/templates/TEMPLATE_ID_HERE",
            "body": {
              "mode": "raw",
              "raw": "{\n  \"name\": \"Product Launch Caption v2\",\n  \"isPublic\": true\n}"
            }
          }
        },
        {
          "name": "Delete Template",
          "request": {
            "method": "DELETE",
            "url": "{{base_url}}/api/templates/TEMPLATE_ID_HERE"
          }
        }
      ]
    },
    {
      "name": "📚 Content History",
      "item": [
        {
          "name": "List Content History",
          "request": {
            "method": "GET",
            "url": {
              "raw": "{{base_url}}/api/content/history?page=1&limit=20",
              "query": [
                { "key": "page", "value": "1" },
                { "key": "limit", "value": "20" },
                { "key": "type", "value": "CAPTION", "disabled": true }
              ]
            }
          }
        },
        {
          "name": "Get Content by ID",
          "request": {
            "method": "GET",
            "url": "{{base_url}}/api/content/CONTENT_ID_HERE"
          }
        },
        {
          "name": "Delete Content",
          "request": {
            "method": "DELETE",
            "url": "{{base_url}}/api/content/CONTENT_ID_HERE"
          }
        }
      ]
    },
    {
      "name": "📊 Analytics",
      "item": [
        {
          "name": "Get Dashboard Stats",
          "request": {
            "method": "GET",
            "url": "{{base_url}}/api/analytics/dashboard"
          }
        },
        {
          "name": "Get Detailed Usage (PRO+)",
          "request": {
            "method": "GET",
            "url": {
              "raw": "{{base_url}}/api/analytics/usage?period=month",
              "query": [
                { "key": "period", "value": "month" }
              ]
            }
          }
        }
      ]
    },
    {
      "name": "⚙️ Workflows (PRO+)",
      "item": [
        {
          "name": "List Workflows",
          "request": {
            "method": "GET",
            "url": "{{base_url}}/api/workflows"
          }
        },
        {
          "name": "Get Workflow by ID",
          "request": {
            "method": "GET",
            "url": "{{base_url}}/api/workflows/WORKFLOW_ID_HERE"
          }
        },
        {
          "name": "Create Workflow",
          "request": {
            "method": "POST",
            "header": [{ "key": "Content-Type", "value": "application/json" }],
            "url": "{{base_url}}/api/workflows",
            "body": {
              "mode": "raw",
              "raw": "{\n  \"name\": \"Weekly Content Package\",\n  \"description\": \"Auto-generate full content package every week\"\n}"
            }
          }
        },
        {
          "name": "Execute Workflow",
          "request": {
            "method": "POST",
            "header": [{ "key": "Content-Type", "value": "application/json" }],
            "url": "{{base_url}}/api/workflows/WORKFLOW_ID_HERE/run",
            "body": {
              "mode": "raw",
              "raw": "{\n  \"topic\": \"Spring collection launch for a fashion brand\",\n  \"platform\": \"instagram\",\n  \"tone\": \"trendy\",\n  \"audience\": \"fashion-conscious millennials\"\n}"
            }
          }
        },
        {
          "name": "Delete Workflow",
          "request": {
            "method": "DELETE",
            "url": "{{base_url}}/api/workflows/WORKFLOW_ID_HERE"
          }
        }
      ]
    },
    {
      "name": "👥 Teams (PRO+)",
      "item": [
        {
          "name": "List My Teams",
          "request": {
            "method": "GET",
            "url": "{{base_url}}/api/teams"
          }
        },
        {
          "name": "Create Team",
          "request": {
            "method": "POST",
            "header": [{ "key": "Content-Type", "value": "application/json" }],
            "url": "{{base_url}}/api/teams",
            "body": {
              "mode": "raw",
              "raw": "{\n  \"name\": \"Marketing Team\"\n}"
            }
          }
        },
        {
          "name": "Invite Member",
          "request": {
            "method": "POST",
            "header": [{ "key": "Content-Type", "value": "application/json" }],
            "url": "{{base_url}}/api/teams/TEAM_ID_HERE/invite",
            "body": {
              "mode": "raw",
              "raw": "{\n  \"email\": \"colleague@example.com\"\n}"
            }
          }
        },
        {
          "name": "Remove Member",
          "request": {
            "method": "DELETE",
            "url": "{{base_url}}/api/teams/TEAM_ID_HERE/members/MEMBER_USER_ID_HERE"
          }
        },
        {
          "name": "Delete Team",
          "request": {
            "method": "DELETE",
            "url": "{{base_url}}/api/teams/TEAM_ID_HERE"
          }
        }
      ]
    },
    {
      "name": "🔔 Notifications",
      "item": [
        {
          "name": "List Notifications",
          "request": {
            "method": "GET",
            "url": {
              "raw": "{{base_url}}/api/notifications?page=1&limit=20",
              "query": [
                { "key": "page", "value": "1" },
                { "key": "limit", "value": "20" }
              ]
            }
          }
        },
        {
          "name": "Mark Notification Read",
          "request": {
            "method": "PUT",
            "url": "{{base_url}}/api/notifications/NOTIFICATION_ID_HERE/read"
          }
        },
        {
          "name": "Mark All Read",
          "request": {
            "method": "PUT",
            "url": "{{base_url}}/api/notifications/read-all"
          }
        },
        {
          "name": "Delete Notification",
          "request": {
            "method": "DELETE",
            "url": "{{base_url}}/api/notifications/NOTIFICATION_ID_HERE"
          }
        }
      ]
    },
    {
      "name": "🎁 Referrals",
      "item": [
        {
          "name": "Get My Referral Link",
          "request": {
            "method": "GET",
            "url": "{{base_url}}/api/referrals/link"
          }
        },
        {
          "name": "Get Referral Stats",
          "request": {
            "method": "GET",
            "url": "{{base_url}}/api/referrals/stats"
          }
        }
      ]
    },
    {
      "name": "💳 Billing",
      "item": [
        {
          "name": "Get Subscription",
          "request": {
            "method": "GET",
            "url": "{{base_url}}/api/billing/subscription"
          }
        },
        {
          "name": "Create Checkout — PRO",
          "request": {
            "method": "POST",
            "header": [{ "key": "Content-Type", "value": "application/json" }],
            "url": "{{base_url}}/api/billing/create-checkout",
            "body": {
              "mode": "raw",
              "raw": "{\n  \"plan\": \"PRO\"\n}"
            }
          }
        },
        {
          "name": "Create Checkout — BUSINESS",
          "request": {
            "method": "POST",
            "header": [{ "key": "Content-Type", "value": "application/json" }],
            "url": "{{base_url}}/api/billing/create-checkout",
            "body": {
              "mode": "raw",
              "raw": "{\n  \"plan\": \"BUSINESS\"\n}"
            }
          }
        },
        {
          "name": "Open Billing Portal",
          "request": {
            "method": "POST",
            "header": [{ "key": "Content-Type", "value": "application/json" }],
            "url": "{{base_url}}/api/billing/create-portal",
            "body": {
              "mode": "raw",
              "raw": "{}"
            }
          }
        }
      ]
    },
    {
      "name": "🛡️ Admin",
      "item": [
        {
          "name": "Platform Stats",
          "request": {
            "method": "GET",
            "url": "{{base_url}}/api/admin/stats"
          }
        },
        {
          "name": "List All Users",
          "request": {
            "method": "GET",
            "url": {
              "raw": "{{base_url}}/api/admin/users?page=1&limit=20",
              "query": [
                { "key": "page", "value": "1" },
                { "key": "limit", "value": "20" },
                { "key": "search", "value": "", "disabled": true }
              ]
            }
          }
        },
        {
          "name": "Suspend User",
          "request": {
            "method": "PUT",
            "url": "{{base_url}}/api/admin/users/USER_ID_HERE/ban"
          }
        },
        {
          "name": "Reactivate User",
          "request": {
            "method": "PUT",
            "url": "{{base_url}}/api/admin/users/USER_ID_HERE/unban"
          }
        },
        {
          "name": "List All Subscriptions",
          "request": {
            "method": "GET",
            "url": {
              "raw": "{{base_url}}/api/admin/subscriptions?page=1&limit=20",
              "query": [
                { "key": "page", "value": "1" },
                { "key": "limit", "value": "20" }
              ]
            }
          }
        }
      ]
    }
  ]
}
```

---

## Request Body Reference

### Caption Request
| Field | Type | Required | Values |
|-------|------|----------|--------|
| `topic` | string | ✅ | Any topic |
| `platform` | string | ✅ | `instagram` `twitter` `linkedin` `facebook` `tiktok` |
| `tone` | string | ❌ | `professional` `casual` `funny` `inspirational` `enthusiastic` |
| `keywords` | string[] | ❌ | Topic keywords |
| `includeEmojis` | boolean | ❌ | Default `false` |
| `includeHashtags` | boolean | ❌ | Default `false` |

### Blog Request
| Field | Type | Required | Values |
|-------|------|----------|--------|
| `topic` | string | ✅ | Any topic |
| `tone` | string | ❌ | See tones above |
| `keywords` | string[] | ❌ | SEO keywords |
| `wordCount` | number | ❌ | `300`–`3000` |
| `includeOutline` | boolean | ❌ | Default `false` |

### Hashtag Request
| Field | Type | Required | Values |
|-------|------|----------|--------|
| `topic` | string | ✅ | Any topic |
| `platform` | string | ✅ | See platforms above |
| `count` | number | ❌ | `5`–`30` |
| `niche` | string | ❌ | Industry/niche |

### Content Types (for filtering history)
`CAPTION` · `BLOG` · `HASHTAG` · `THREAD` · `SCRIPT` · `AD_COPY`

---

## Response Format

All endpoints return a consistent response shape:

```json
// Success
{
  "success": true,
  "message": "Success",
  "data": { ... }
}

// Paginated
{
  "success": true,
  "message": "Success",
  "data": [ ... ],
  "pagination": {
    "total": 100,
    "page": 1,
    "limit": 20,
    "totalPages": 5,
    "hasNextPage": true,
    "hasPreviousPage": false
  }
}

// Error
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    { "field": "topic", "message": "Required" }
  ]
}

// SSE Stream (chat messages)
data: {"chunk":"Here is the "}
data: {"chunk":"first part..."}
data: {"done":true}
```
