# Image Processing API

This project is a simple **Node.js + Express + TypeScript API** that resizes images using the [Sharp](https://sharp.pixelplumbing.com/) library.  
It demonstrates middleware, modular architecture, TypeScript compilation, unit testing with Jasmine + SuperTest, and caching of processed images.

---

## Getting Started

### 1. Install dependencies

npm install

### 2. Build the project

npm run build
### 3. Start the server
* Development mode (TypeScript via ts-node):

npm start



* The server will run at:


http://localhost:3000

*  API Usage

The API exposes one endpoint:


GET /api/images?filename=<name>&width=<w>&height=<h>
filename: The name of the image file in the /images folder (without extension, e.g., encenadaport)

width: Desired width in pixels (must be a positive number)

height: Desired height in pixels (must be a positive number)

Resized images are cached in the /thumb folder so repeated requests are faster.

* Working Example URLs
Resize encenadaport.jpg to 200x200:
http://localhost:3000/api/images?filename=encenadaport&width=200&height=200

* Example Failure URLs
Missing required parameters:
http://localhost:3000/api/images?filename=encenadaport

* Non-existing file:
http://localhost:3000/api/images?filename=doesnotexist&width=200&height=200

* Invalid parameter (negative width):
http://localhost:3000/api/images?filename=encenadaport&width=-100&height=200

Running Tests
Unit and integration tests are written using Jasmine and SuperTest.

* Run the test suite:


npm test

Tests include:

Endpoint success and error cases





