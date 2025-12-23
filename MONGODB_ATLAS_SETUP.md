# MongoDB Atlas Setup Guide

## Step-by-Step Instructions

### Step 1: Create MongoDB Atlas Account
1. Go to: https://www.mongodb.com/cloud/atlas/register
2. Click "Try Free" or "Sign Up"
3. Fill in your details and create an account

### Step 2: Create a Free Cluster
1. After logging in, you'll see "Create a Deployment"
2. Choose **M0 FREE** tier (Free Forever)
3. Select a cloud provider (AWS recommended)
4. Choose a region closest to you
5. Click "Create Deployment" (takes 1-3 minutes)

### Step 3: Create Database User
1. You'll see a security setup screen
2. **Create Database User:**
   - Username: (choose any, e.g., `admin` or `myuser`)
   - Password: (create a strong password - **SAVE THIS!**)
   - Click "Create Database User"

### Step 4: Configure Network Access
1. Click "Add My Current IP Address" (or "Allow Access from Anywhere" for development)
2. Click "Finish and Close"

### Step 5: Get Your Connection String
1. Click "Connect" button on your cluster
2. Choose "Connect your application"
3. Select "Node.js" and version "5.5 or later"
4. Copy the connection string (looks like):
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

### Step 6: Update Your Connection String
Replace `<username>` and `<password>` with your database user credentials:
```
mongodb+srv://myuser:mypassword@cluster0.xxxxx.mongodb.net/secure_user_profile?retryWrites=true&w=majority
```

**Important:** 
- Replace `myuser` with your actual username
- Replace `mypassword` with your actual password
- Add `/secure_user_profile` before the `?` to specify the database name

### Step 7: Update .env File
Once you have your connection string, we'll update the `.env` file in the backend folder.

---

## Quick Reference

**Connection String Format:**
```
mongodb+srv://USERNAME:PASSWORD@cluster0.xxxxx.mongodb.net/DATABASE_NAME?retryWrites=true&w=majority
```

**Example:**
```
mongodb+srv://admin:MySecurePass123@cluster0.abc123.mongodb.net/secure_user_profile?retryWrites=true&w=majority
```

---

## After Setup

1. Update your `.env` file with the connection string
2. Restart your backend server
3. The server will automatically connect to MongoDB Atlas

