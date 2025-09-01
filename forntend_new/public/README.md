# Public Folder

This folder contains static assets that are served directly by the web server.

## Structure

```
public/
├── index.html          # Main HTML file
├── vite.svg           # Application icon
├── models/            # 3D model files (.obj, .fbx, .stl, etc.)
└── README.md          # This file
```

## Usage

### Static Assets
- **index.html**: The main HTML template for the React application
- **vite.svg**: Application favicon and icon

### 3D Models
Place your 3D model files in the `models/` folder. Supported formats:
- `.obj` - Wavefront OBJ files
- `.fbx` - Autodesk FBX files  
- `.stl` - Stereolithography files
- `.gltf` - GL Transmission Format files

### Accessing Files
Files in the public folder can be accessed directly via URL:
- `http://localhost:3001/models/your-model.obj`
- `http://localhost:3001/vite.svg`

### Adding New Models
1. Place your 3D model file in the `public/models/` folder
2. Update the database to reference the model with the correct URL
3. The model will be available in the 3D viewer

## Example
If you have a file `public/models/chair.obj`, you can reference it in your database as:
```
file_url: "http://localhost:3001/models/chair.obj"
```
