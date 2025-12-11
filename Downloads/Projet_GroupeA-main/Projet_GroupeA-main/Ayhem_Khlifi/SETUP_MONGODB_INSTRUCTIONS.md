# AUTOMATED MongoDB Atlas Setup Instructions

## I cannot create a MongoDB Atlas account for you automatically, but here's the FASTEST way (5 minutes):

### Method 1: MongoDB Atlas (Recommended - 100% Free Forever)

1. **Click this link:** https://www.mongodb.com/cloud/atlas/register

2. **Sign up:**
   - Use your Google account (fastest - 1 click)
   - OR use email + password

3. **Create FREE Cluster:**
   - After login, click "Build a Database"
   - Choose "M0 FREE" tier
   - Cloud: AWS
   - Region: Pick closest (e.g., Frankfurt for Europe)
   - Cluster Name: smart-city
   - Click "Create Deployment"
   - ⏰ Wait 3 minutes for deployment

4. **Security Setup:**
   
   A. **Database User** (will popup automatically):
      - Username: `smartcity`
      - Click "Autogenerate Secure Password"
      - **📋 COPY THE PASSWORD!** (You'll need it next)
      - Click "Create Database User"
   
   B. **Network Access:**
      - Click "Network Access" in left menu
      - Click "Add IP Address"
      - Click "Allow Access from Anywhere"
      - Confirm

5. **Get Connection String:**
   - Click "Database" in left menu
   - Click "Connect" button
   - Choose "Drivers"
   - **📋 COPY the connection string**
   - It looks like: `mongodb+srv://smartcity:<password>@smart-city.xxxxx.mongodb.net/`

6. **Replace <password>:**
   - Take the connection string you copied
   - Replace `<password>` with the actual password you saved earlier
   
   Example:
   ```
   Before: mongodb+srv://smartcity:<password>@smart-city.abc123.mongodb.net/
   After:  mongodb+srv://smartcity:MyP@ssw0rd123@smart-city.abc123.mongodb.net/
   ```

7. **Configure Project:**
   ```powershell
   # Run in PowerShell:
   .\setup-mongodb.ps1
   ```
   Paste your connection string when asked.

8. **Done! Now run:**
   ```powershell
   .\start-services.ps1
   .\test-apis.ps1
   ```

---

### Method 2: Local MongoDB (If you prefer local install)

**Download:** https://www.mongodb.com/try/download/community

1. Download MongoDB Community Server
2. Install with default settings
3. MongoDB will start automatically as a Windows service
4. Run the project:
   ```powershell
   .\start-services.ps1
   .\test-apis.ps1
   ```

---

## Why I Can't Do This Automatically:

- ❌ Cannot create accounts on external services (MongoDB Atlas)
- ❌ Cannot install system software (MongoDB locally)
- ✅ Can configure your project once you have credentials
- ✅ Can start all services and test them

---

## What I CAN Do Right Now:

Let me show you the project WITHOUT databases first:

```powershell
# 1. Start the API Gateway and Orchestrator (these work without DB)
cd api-gateway
start powershell {npm start}

cd ../orchestrator  
start powershell {npm start}

# 2. Check they're running
curl.exe http://localhost:3000/health
curl.exe http://localhost:3001/health
```

Then once you set up MongoDB (5 min), all features will work!

---

## ⚡ FASTEST OPTION:

Use MongoDB Atlas (Method 1 above) - NO installation, works in 5 minutes!
