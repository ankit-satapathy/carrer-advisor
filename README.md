# Career Advisor App

A Flask-based web application that helps students choose their career path based on aptitude tests and provides information about colleges and career paths.

## Features

- **AI-Powered Marksheet Analysis**: Upload marksheet images and get automatic mark extraction using OCR and TensorFlow
- **Aptitude-Based Career Assessment**: Take quizzes to discover suitable career streams
- **Course Recommendations**: Get personalized course suggestions based on your interests and academic performance
- **College Directory**: Browse government colleges with detailed information
- **Career Path Mapping**: Explore career opportunities for different streams
- **User Profiles**: Track your progress and quiz history
- **Smart Document Processing**: Advanced OCR with subject recognition and mark validation

## Setup Instructions

### Prerequisites

- Python 3.7+
- MySQL Server
- Tesseract OCR (for automatic marksheet analysis)
- pip (Python package installer)

### Installation

1. **Clone or download the project**
   ```bash
   cd career-advisor
   ```

2. **Create a virtual environment** (recommended)
   ```bash
   python -m venv venv
   venv\Scripts\activate  # On Windows
   # source venv/bin/activate  # On macOS/Linux
   ```

3. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

4. **Set up environment variables**
   ```bash
   copy .env.example .env
   ```
   Edit the `.env` file with your MySQL credentials:
   ```
   MYSQL_HOST=localhost
   MYSQL_USER=root
   MYSQL_PASSWORD=your_mysql_password
   MYSQL_DB=career_advisor
   ```

5. **Set up OCR (Optional but recommended)**
   For automatic marksheet analysis, install Tesseract OCR:
   
   **Windows:**
   - Download from: https://github.com/UB-Mannheim/tesseract/wiki
   - Install to default location
   
   **Ubuntu/Debian:**
   ```bash
   sudo apt install tesseract-ocr
   ```
   
   **macOS:**
   ```bash
   brew install tesseract
   ```
   
   See `SETUP_OCR.md` for detailed OCR setup instructions.

6. **Set up the database**
   
   **Option 1: Using the setup script (Recommended)**
   ```bash
   python setup_db.py
   ```
   
   **Option 2: Manual setup**
   - Open MySQL command line or workbench
   - Run the commands from `schema.sql`

6. **Run the application**
   ```bash
   python app.py
   ```

7. **Access the application**
   Open your browser and go to `http://127.0.0.1:5000`

## Project Structure

```
career-advisor/
├── app.py              # Main Flask application
├── config.py           # Configuration settings
├── schema.sql          # Database schema
├── setup_db.py         # Database setup script
├── requirements.txt    # Python dependencies
├── .env.example        # Environment variables template
├── static/
│   ├── css/
│   │   └── style.css   # Stylesheet
│   └── js/
│       └── script.js   # JavaScript
└── templates/          # HTML templates
    ├── base.html
    ├── index.html
    ├── quiz.html
    ├── results.html
    ├── colleges.html
    ├── career_paths.html
    ├── login.html
    ├── register.html
    └── profile.html
```

## Database Schema

The application uses the following tables:

- **users**: User account information
- **quiz_results**: Quiz results and recommendations
- **colleges**: College information and details
- **career_paths**: Career path information for different streams

## Configuration

Database configuration is handled in `config.py`. The app looks for the following environment variables:

- `SECRET_KEY`: Flask secret key for sessions
- `MYSQL_HOST`: MySQL server host (default: localhost)
- `MYSQL_USER`: MySQL username (default: root)
- `MYSQL_PASSWORD`: MySQL password
- `MYSQL_DB`: Database name (default: career_advisor)

## Usage

1. **Register/Login**: Create an account or login to save your progress
2. **Take Quiz**: Complete the aptitude assessment
3. **View Results**: Get personalized career recommendations
4. **Explore Colleges**: Browse colleges based on your interests
5. **Career Paths**: Explore different career options
6. **Profile**: Update your information and view quiz history

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## Troubleshooting

### Common Issues

1. **Database Connection Error**
   - Check MySQL server is running
   - Verify credentials in `.env` file
   - Ensure database exists

2. **Import Errors**
   - Make sure all dependencies are installed
   - Check Python version compatibility

3. **Port Already in Use**
   - Change the port in `app.py`: `app.run(debug=True, port=5001)`

## License

This project is open source and available under the MIT License.