# 🌊 Rising Waters - Flood Prediction System

## 📌 Overview

Rising Waters is a Machine Learning-based Flood Prediction System developed using Flask and XGBoost. The application predicts the likelihood of flooding based on weather and rainfall parameters, providing users with quick and accurate flood risk assessments through a simple web interface.

---

## 🚀 Live Demo

🔗 **Live Application:** https://rising-waters-9zxk.onrender.com/

> **Note:** Replace the above URL with your actual Render deployment link after deployment.

---

## ✨ Features

- 🌧️ Flood prediction using a trained XGBoost model
- 📊 Data preprocessing with StandardScaler
- 🖥️ User-friendly web interface
- ⚡ Instant prediction results
- 📱 Responsive design
- 🔍 API endpoint for prediction testing

---

## 🛠️ Technologies Used

- Python 3.10+
- Flask
- Pandas
- NumPy
- Scikit-learn
- XGBoost
- HTML5
- CSS3
- JavaScript

---

## 📁 Project Structure

```
Rising-Waters/
│── app.py
│── requirements.txt
│── README.md
│── models/
│   ├── best_model.pkl
│   └── scaler.pkl
│── templates/
│── static/
│── dataset/
```

---

## ⚙️ Installation

### 1. Clone the Repository

```bash
git clone https://github.com/Keerthana8105/Rising-Waters.git
```

### 2. Navigate to the Project Folder

```bash
cd Rising-Waters
```

### 3. Create a Virtual Environment (Optional)

```bash
python -m venv venv
```

Activate the virtual environment:

**Windows**

```bash
venv\Scripts\activate
```

**Linux/macOS**

```bash
source venv/bin/activate
```

### 4. Install Dependencies

```bash
pip install -r requirements.txt
```

### 5. Run the Application

```bash
python app.py
```

### 6. Open the Application

Visit:

```
http://127.0.0.1:5000
```

---

## 📥 Input Parameters

The application accepts the following inputs:

- Temperature
- Humidity
- Cloud Cover
- Annual Rainfall
- January–February Rainfall
- March–May Rainfall
- June–September Rainfall
- October–December Rainfall
- Average June Rainfall
- Subdivision Code

---

## 📤 Output

The system predicts one of the following:

- ✅ Low Chance of Flood
- ⚠️ High Chance of Flood

---

## 🧪 Testing

The application has been tested using:

- ✅ Postman API Testing
- ✅ Functional Testing
- ✅ Prediction Validation
- ✅ Local Server Testing

---

## 👩‍💻 Author

**Keerthana Katumala**

B.Tech – Computer Science and Engineering

GitHub: **https://github.com/Keerthana8105**

---

## 📄 License

This project is developed for academic and educational purposes.
