# 🚗 Smart CCTV Parking Management System (ANPR)

An automated, high-performance **Automatic Number Plate Recognition (ANPR)** and parking logging system. This project leverages state-of-the-art Computer Vision to detect vehicle license plates in real-time, extract data, and intelligently manage parking entries via a modern web interface.

---

##  Core Architecture & Workflow

1. **Video Ingestion:** Real-time video feeds from CCTV cameras or webcams are processed frame-by-frame using **OpenCV**.
2. **Object Detection (YOLOv11s):** A high-accuracy **YOLOv11s** model pinpoints the vehicle and isolates the exact bounding box coordinates of the license plate.
3. **Character Recognition (EasyOCR):** The isolated license plate image undergoes preprocessing (grayscaling/resizing) and is passed to **EasyOCR** (PyTorch-based Deep Learning) to extract alphanumeric strings.
4. **Intelligent Backend Verification:** The **FastAPI** backend queries the local database. It utilizes **Fuzzy Logic (Levenshtein Distance)** to handle OCR reading errors. If a plate shares an $80\%$ or higher similarity score with a record, it maps to the correct registration.
5. **Real-Time UI Update:** The live stream updates via server endpoints instantly displaying a **Green Bounding Box (KNOWN VEHICLE)** or a **Red Bounding Box (UNKNOWN VISITOR)**, with logs concurrently inserted into the database.

---

## 🛠️ Technology Stack

| Component | Technology Used | Description |
| :--- | :--- | :--- |
| **Frontend** | React.js, TypeScript, Vite, Tailwind CSS | High-performance, responsive administration dashboard panels. |
| **Backend** | FastAPI (Python) | Asynchronous, low-latency RESTful API system for streaming and logic execution. |
| **Database** | SQLite3 | Serverless, self-contained relational storage engine for robust system state data. |
| **Machine Learning** | YOLOv11s, PyTorch | Deep Learning framework optimized for real-time object detection tasks. |
| **OCR Engine** | EasyOCR | Neural-network-driven optical character recognition pipeline. |
| **Image Processing**| OpenCV | Computer vision backend layer managing real-time video stream manipulation. |

---

##  Key Features

* **Real-Time Stream Processing:** Concurrent video frame rendering with ultra-low latency bounds on standard computing nodes.
* **Fuzzy Plate Matching Algorithm:** Mitigates optical errors (e.g., mistaking `7` for `1` or `B` for `8`) using string distance similarity computations.
* **Burst Control Cooldown:** Integrated 5-second tracking window logic to prevent redundant multi-row entry logging for the same gate event.
* **Unified Admin Panel:** Complete data governance interfaces including operator/staff role allocation, real-time analytics graphs, dynamic registration forms, and comprehensive log querying tabs.

---

## 📊 Database Schema Summary

The relational database architecture inside `parking_system.db` consists of two optimized tables using auto-incrementing integers as Primary Keys:

* **`vehicles` Table:** Tracks structural vehicle entities (`id`, `plate`, `owner`, `type`, `category`, `status`, `lastEntry`).
* **`users` Table:** Handles authorized system personnel and administrative operator data (`id`, `name`, `email`, `role`).

---
Developed as a Master of Computer Applications Technical Framework Capstone Project.
