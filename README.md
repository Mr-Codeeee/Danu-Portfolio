# Portfolio Website - Muhammad Daniyal Khan

A professional, modern portfolio website with easy customization through a simple JSON configuration file.

## Features

- ✨ Professional and modern design
- 📱 Fully responsive layout
- 🎨 Beautiful gradient hero section
- 🔐 Secure admin login system
- 🛠️ Easy-to-use admin panel for editing
- 💾 Data stored in browser localStorage
- ⚡ Fast and lightweight
- 🌐 No build process required - works directly in browser

## Admin Access

**To edit your portfolio, you need to log in first!**

1. Click the "Admin" link in the navigation bar (or go to `login.html`)
2. Enter your password (default: `admin123`)
3. You'll be redirected to the admin panel where you can:
   - Change your profile picture
   - Update your bio
   - Add/edit/delete projects
   - Update social media links

### Changing Your Password

To change the admin password, edit the `ADMIN_PASSWORD` constant in `auth.js`:

```javascript
const ADMIN_PASSWORD = 'your-new-password';
```

**Important:** Make sure to use a strong password!

## How to Customize

### Using the Admin Panel (Recommended)

The easiest way to customize your portfolio is through the admin panel:

1. Log in using the "Admin" link
2. Edit your profile picture, bio, and job title
3. Add or remove projects
4. Update social media links
5. Click "Save" buttons to apply changes

All changes are saved to your browser's localStorage and will persist across sessions.

### Manual Editing (Alternative)

You can also edit the `config.json` file directly, but changes made through the admin panel will take precedence.

### Using Admin Panel

1. **Change Profile Picture**: 
   - Log in to admin panel
   - Enter image URL or local path in "Profile Picture URL" field
   - Click "Save Profile"

2. **Update Bio**: 
   - Log in to admin panel
   - Edit the bio textarea
   - Click "Save Profile"

3. **Add Projects**: 
   - Log in to admin panel
   - Fill in project title, description, and GitHub link
   - Click "Add Project"

4. **Delete Projects**: 
   - Log in to admin panel
   - Click "Delete" button on any project card

5. **Update Social Links**: 
   - Log in to admin panel
   - Enter GitHub and LinkedIn URLs
   - Click "Save Social Links"

### Manual Editing (config.json)

If you prefer to edit `config.json` directly, see the original structure below. Note that admin panel changes will override config.json.

**Profile Picture:**
```json
"profileImage": "path/to/your/image.jpg"
```

**Bio:**
```json
"bio": "Your bio text goes here..."
```

**Projects:**
```json
{
  "title": "Project Name",
  "description": "Project description",
  "githubLink": "https://github.com/username/project"
}
```

## Running the Portfolio

### Option 1: Open Directly
Simply open `index.html` in your web browser. Note: For `config.json` to load properly, you may need to use a local server.

### Option 2: Using a Local Server (Recommended)

**Python:**
```bash
python -m http.server 8000
```

**Node.js (with http-server):**
```bash
npx http-server
```

**VS Code:**
- Install the "Live Server" extension
- Right-click on `index.html` and select "Open with Live Server"

Then navigate to `http://localhost:8000` (or the port shown) in your browser.

## File Structure

```
portfolio/
├── index.html          # Main portfolio page
├── login.html          # Login page for admin access
├── admin.html          # Admin panel for editing portfolio
├── styles.css          # All styling
├── script.js           # JavaScript for portfolio display
├── auth.js             # Authentication logic
├── admin.js            # Admin panel functionality
├── config.json         # Default configuration file
└── README.md           # This file
```

## Customization Tips

1. **Profile Image**: For best results, use a square image (e.g., 400x400px or 600x600px). The image will be automatically cropped to a circle.

2. **Projects**: You can add as many projects as you want. The layout will automatically adjust.

3. **Bio**: Keep your bio concise but informative. 2-4 sentences work well.

4. **Colors**: To change the color scheme, edit the CSS variables in `styles.css` (lines starting with `--primary-color`, etc.).

## Browser Support

This portfolio works on all modern browsers:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Opera (latest)

## Notes

- **Data Storage**: Portfolio data is stored in browser localStorage after editing through the admin panel
- **Session**: Admin sessions last 24 hours, then you'll need to log in again
- **Password Security**: Change the default password in `auth.js` before deploying
- **Image Paths**: Image paths are relative to the `index.html` file location, or use full URLs
- **GitHub Links**: All GitHub links open in a new tab automatically
- **Responsive**: The portfolio is fully responsive and works on mobile devices
- **Browser Support**: Works on all modern browsers with localStorage support

## Need Help?

If you encounter any issues:
1. Check that `config.json` is valid JSON
2. Ensure image paths are correct
3. Verify that all required fields are present in `config.json`
4. Check browser console for any error messages

---

**Enjoy your new portfolio! 🚀**

