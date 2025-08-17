✅ PHASE 1: Setup & Models
 Initialize Node.js project with Express (ES6 style)

 Setup .env and MongoDB connection

 Create User model with role: 'user' | 'admin'

 Create Complaint model with fields like title, description, photo, status, and user (ObjectId)

🚧 PHASE 2: Authentication (Protecting the App)
 Create register route (for normal users)

 Create login route (return JWT)

 Hash passwords using bcrypt

 Create middleware to protect routes using JWT (authMiddleware)

 Add logic to manually create admin users






📝 PHASE 3: Complaint Management
 Create complaint routes:

 POST /api/complaints — user can raise a complaint

 GET /api/complaints — list complaints (for admin/dashboard)

 GET /api/complaints/mine — user can see their own complaints

 PATCH /api/complaints/:id/status — admin updates status

 Use .populate() to get user details in responses








🖼️ PHASE 4: Image Upload
 Use multer to handle photo upload

 Store photo filename in the photo field of the complaint

 Serve uploaded images from a static /uploads path





📍 PHASE 5: Location Handling (Optional Enhancement)
 Decide: will you store text address or GPS coordinates (lat/lng)?

 Capture that from frontend and save in location field




🛡️ PHASE 6: Role-based Access
 Protect admin routes (only admins can update status or view all complaints)

 Normal users can only create + view their own complaints



🧪 PHASE 7: Testing
 Use tools like Postman to test all endpoints

 Make sure unauthorized access is blocked

🔁 PHASE 8: Frontend (React)
    We’ll do this later — but once backend is done, the frontend connects to all your API routes.
