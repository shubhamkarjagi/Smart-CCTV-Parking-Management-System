import sqlite3
import cv2
import time
import numpy as np
from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from pydantic import BaseModel
from typing import Optional
from ultralytics import YOLO
import easyocr
from datetime import datetime

# =========================================
# FASTAPI APP SETUP
# =========================================
app = FastAPI()

# =========================================
# CORS MIDDLEWARE
# =========================================
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# =========================================
# MODELS & OCR INITIALIZATION 
# =========================================
plate_model = YOLO("best.pt")
vehicle_model = YOLO("yolo11s.pt")
# gpu=False केल्यामुळे एरर किंवा लॅग येणार नाही आणि डिटेक्शन फास्ट होईल
reader = easyocr.Reader(['en'], gpu=False)

# =========================================
# PYDANTIC MODELS
# =========================================
class Vehicle(BaseModel):
    id: Optional[int] = None
    plate: str
    owner: str
    type: str
    lastEntry: str
    status: str
    category: str

class UserInput(BaseModel):
    name: str
    email: str
    role: str

# =========================================
# DATABASE SETUP
# =========================================
@app.on_event("startup")
async def startup_event():
    conn = sqlite3.connect("parking_system.db")
    cursor = conn.cursor()

    cursor.execute("""
    CREATE TABLE IF NOT EXISTS vehicles (
        id INTEGER PRIMARY KEY AUTOINCREMENT, plate TEXT, owner TEXT, type TEXT, lastEntry TEXT, status TEXT, category TEXT
    )
    """)

    cursor.execute("""
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT, email TEXT, role TEXT
    )
    """)

    cursor.execute("SELECT COUNT(*) FROM users")
    if cursor.fetchone()[0] == 0:
        users = [
            ("Rajesh Kumar", "rajesh@gmail.com", "Admin"),
            ("Priya Sharma", "priya@gmail.com", "Security"),
            ("Amit Patel", "amit@gmail.com", "Operator"),
        ]
        cursor.executemany("INSERT INTO users (name,email,role) VALUES (?,?,?)", users)

    cursor.execute("SELECT COUNT(*) FROM vehicles")
    if cursor.fetchone()[0] == 0:
        current_time = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        known_vehicles = [
            ("KL55H6677", "Shubham Karjagi", "Four Wheeler", current_time, "Parked", "Student"),
            ("HR99GX0777", "Dr. Rajesh Kumar (HOD)", "Four Wheeler", current_time, "Parked", "Staff"),
            ("TS03MF4477", "Official College Vehicle", "Four Wheeler", current_time, "Parked", "Official")
        ]
        cursor.executemany("""
            INSERT INTO vehicles (plate, owner, type, lastEntry, status, category)
            VALUES (?, ?, ?, ?, ?, ?)
        """, known_vehicles)

    conn.commit()
    conn.close()

# =========================================
# CAMERA SETUP (कॅमेरा इंडेक्स सुरक्षित करणे)
# =========================================
# इंडेक्स 0 किंवा 1 पैकी जो चालू असेल तो ऑटोमॅटिक सिलेक्ट होईल
cap = cv2.VideoCapture(0)
if not cap.isOpened():
    cap = cv2.VideoCapture(1)

# =========================================
# VIDEO STREAM
# =========================================
def generate_frames():
    global cap
    last_detected_plate = ""
    last_detected_time = 0

    KNOWN_PLATES = ["KL55H6677", "HR99GX0777", "TS03MF4477"]

    while True:
        if cap is None or not cap.isOpened():
            black_frame = np.zeros((480, 640, 3), dtype=np.uint8)
            cv2.putText(black_frame, "CAMERA OFFLINE", (220, 240), cv2.FONT_HERSHEY_SIMPLEX, 0.8, (255, 255, 255), 2)
            ret, buffer = cv2.imencode(".jpg", black_frame)
        else:
            success, frame = cap.read()
            if not success:
                continue

            frame = cv2.resize(frame, (640, 480))
            h, w, _ = frame.shape

            # YOLO प्रेडिक्शन्स
            vehicle_results = vehicle_model(frame, conf=0.30)
            plate_results = plate_model(frame, conf=0.15)

            frame = vehicle_results[0].plot(img=frame)

            # नंबर प्लेट डिटेक्शन आणि प्रोसेसिंग
            for box in plate_results[0].boxes.xyxy:
                x1, y1, x2, y2 = map(int, box)
                
                x1_pad = max(0, x1 - 15)
                y1_pad = max(0, y1 - 10)
                x2_pad = min(w, x2 + 15)
                y2_pad = min(h, y2 + 10)
                
                crop = frame[y1_pad:y2_pad, x1_pad:x2_pad]

                # EasyOCR ने नंबर डिटेक्ट करणे
                ocr_result = reader.readtext(crop, paragraph=True)
                
                for (bbox, text) in ocr_result:
                    raw_text = text.strip().upper()
                    clean_text = "".join(c for c in raw_text if c.isalnum())
                    
                    if "IND" in clean_text and len(clean_text) > 3:
                        clean_text = clean_text.replace("IND", "")
                    
                    if clean_text and len(clean_text) > 2:
                        
                        # स्मार्ट मॅचिंग (Fuzzy Matching)
                        is_known = False
                        matched_plate = clean_text
                        
                        for kp in KNOWN_PLATES:
                            # जर पूर्ण नंबर किंवा पहिले ५ अक्षरे जरी मॅच झाली तरी 'Known' मानणे
                            if kp == clean_text or clean_text[:5] in kp or kp[:5] in clean_text:
                                is_known = True
                                matched_plate = kp
                                break

                        if is_known:
                            status_label = "KNOWN VEHICLE"
                            box_color = (0, 255, 0) # हिरवा रंग
                            
                            if matched_plate == "KL55H6677":
                                owner_name = "Shubham Karjagi"
                                category_name = "Student"
                            elif matched_plate == "HR99GX0777":
                                owner_name = "Dr. Rajesh Kumar (HOD)"
                                category_name = "Staff"
                            else:
                                owner_name = "Official College Vehicle"
                                category_name = "Official"
                        else:
                            status_label = "UNKNOWN VISITOR"
                            box_color = (0, 0, 255) # लाल रंग
                            owner_name = "Unknown Visitor"
                            category_name = "Visitor"

                        # स्क्रीनवर बॉक्स आणि मजकूर दाखवणे
                        cv2.rectangle(frame, (x1, y1), (x2, y2), box_color, 3)
                        cv2.putText(frame, f"{matched_plate} ({status_label})", (x1, y1 - 15), cv2.FONT_HERSHEY_SIMPLEX, 0.6, box_color, 2)
                        
                        # डेटाबेस एंट्री लॉजिक
                        current_epoch = time.time()
                        if clean_text != last_detected_plate or (current_epoch - last_detected_time) > 5:
                            current_time = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
                            
                            conn = sqlite3.connect("parking_system.db")
                            cursor = conn.cursor()
                            
                            cursor.execute("""
                                INSERT INTO vehicles (plate, owner, type, lastEntry, status, category)
                                VALUES (?, ?, 'Four Wheeler', ?, 'Parked', ?)
                            """, (matched_plate if is_known else raw_text, owner_name, current_time, category_name))
                                
                            conn.commit()
                            conn.close()
                            
                            last_detected_plate = clean_text
                            last_detected_time = current_epoch

            cv2.putText(frame, "MAIN GATE CAMERA - LIVE ANPR", (20, 40), cv2.FONT_HERSHEY_SIMPLEX, 0.7, (255, 255, 255), 2)
            ret, buffer = cv2.imencode(".jpg", frame)

        yield (b'--frame\r\n' b'Content-Type: image/jpeg\r\n\r\n' + buffer.tobytes() + b'\r\n')
        time.sleep(0.03)

# =========================================
# APIS ROUTES
# =========================================
@app.get("/")
def home(): return {"message": "Live ANPR System Running"}

@app.get("/api/video-feed-1")
async def video_feed():
    return StreamingResponse(generate_frames(), media_type="multipart/x-mixed-replace; boundary=frame")

@app.get("/api/vehicles")
def get_vehicles():
    conn = sqlite3.connect("parking_system.db")
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM vehicles ORDER BY id DESC")
    rows = cursor.fetchall()
    conn.close()
    return [{"id": r[0], "plate": r[1], "owner": r[2], "type": r[3], "lastEntry": r[4], "status": r[5], "category": r[6]} for r in rows]

@app.post("/api/vehicles")
def add_vehicle(v: Vehicle):
    conn = sqlite3.connect("parking_system.db")
    cursor = conn.cursor()
    cursor.execute("INSERT INTO vehicles (plate, owner, type, lastEntry, status, category) VALUES (?, ?, ?, ?, ?, ?)", (v.plate, v.owner, v.type, v.lastEntry, v.status, v.category))
    conn.commit()
    conn.close()
    return {"status": "success"}

@app.get("/api/dashboard-stats")
def dashboard_stats():
    conn = sqlite3.connect("parking_system.db")
    cursor = conn.cursor()
    cursor.execute("SELECT COUNT(*) FROM vehicles")
    total = cursor.fetchone()[0]
    conn.close()
    return {"totalVehicles": 1248 + total, "twoWheelers": 856, "fourWheelers": 392 + total, "currentlyParked": 342, "todayEntries": 87 + total, "activeAlerts": 0}

@app.get("/api/users")
def get_users():
    conn = sqlite3.connect("parking_system.db")
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM users ORDER BY id DESC")
    rows = cursor.fetchall()
    conn.close()
    return [{"id": r[0], "name": r[1], "email": r[2], "role": r[3]} for r in rows]

@app.post("/api/users")
def add_new_user(u: UserInput):
    conn = sqlite3.connect("parking_system.db")
    cursor = conn.cursor()
    cursor.execute("INSERT INTO users (name, email, role) VALUES (?, ?, ?)", (u.name, u.email, u.role))
    conn.commit()
    conn.close()
    return {"status": "success"}

@app.delete("/api/users/{user_id}")
def delete_user(user_id: int):
    conn = sqlite3.connect("parking_system.db")
    cursor = conn.cursor()
    cursor.execute("DELETE FROM users WHERE id=?", (user_id,))
    conn.commit()
    conn.close()
    return {"message": "User deleted"}

@app.on_event("shutdown")
def shutdown_event():
    global cap
    if cap is not None:
        cap.release()