from SessionLog import *


from fastapi import FastAPI, HTTPException
from fastapi.staticfiles import StaticFiles
from fastapi.responses import HTMLResponse, FileResponse
from pydantic import BaseModel
import sqlite3

from pathlib import Path
BASE_DIR = Path(__file__).resolve().parent



class Activity(BaseModel):
	topic: str
	goals: str
	description1: str
	description2: str
	intervals: str = "[]"



class AppReport():
	index_fn = "SessionReport.html"
	DB_fn = "report.db"



	def db(self):
		conn = sqlite3.connect(self.DB_fn)
		conn.row_factory = sqlite3.Row
		return conn



	def __init__(self):
		with self.db() as conn:
			conn.execute("""
			CREATE TABLE IF NOT EXISTS activities(
				id INTEGER PRIMARY KEY AUTOINCREMENT,
				topic TEXT NOT NULL,
				goals TEXT NOT NULL,
				description1 TEXT NOT NULL,
				description2 TEXT NOT NULL,
				intervals TEXT NOT NULL
			)
			""")



	def index(self):
		return FileResponse(BASE_DIR / "static" / self.index_fn)



	def activities(self):
		with self.db() as conn:
			return [dict(x) for x in conn.execute(
				"SELECT * FROM activities ORDER BY id DESC"
			)]



	def add(self, a: Activity):
		with self.db() as conn:
			cur=conn.execute(
				"""
				INSERT INTO activities
				(topic,goals,description1,description2,intervals)
				VALUES(?,?,?,?,?)
				""",
				(
					a.topic,
					a.goals,
					a.description1,
					a.description2,
					a.intervals
				)
			)

			conn.commit()
			return {"id": cur.lastrowid}



	'''
	def update(self, id: int, a: Activity):
		with self.db() as conn:
			cur = conn.execute(
				"UPDATE activities SET title=?,minutes=?,note=? WHERE id=?",
				(a.title, a.minutes, a.note, id)
			)
			conn.commit()
			if cur.rowcount == 0:
				raise HTTPException(404)
			return {"ok": True}
	'''


	def delete(self, id: int):
		with self.db() as conn:
			cur = conn.execute(
				"DELETE FROM activities WHERE id=?",
				(id,)
			)
			conn.commit()
			if cur.rowcount == 0:
				raise HTTPException(404)
			return {"ok": True}



	def get_log(self):
		return list(SessionLog_buffer)


#### Router

app_report = AppReport()

app = FastAPI()
app.mount("/static", StaticFiles(directory=BASE_DIR / "static"), name="static")

@app.get("/", response_class=HTMLResponse)
def index():
	return app_report.index()

@app.get("/activities")
def activities():
	return app_report.activities()

@app.post("/activities")
def add(a: Activity):
	return app_report.add(a)

@app.put("/activities/{id}")
def update(id: int, a: Activity):
	return app_report.update(id, a)

@app.delete("/activities/{id}")
def delete(id: int):
	return app_report.delete(id)

@app.get("/log")
def get_log():
	return app_report.get_log()



if __name__ == "__main__":
	logging.warning("Starting SessionReport")


	import threading
	import webview
	import uvicorn


	def server():
		uvicorn.run(
			app,
			host="127.0.0.1",
			port=8000,
#			log_config=None,
		)

	threading.Thread(target=server, daemon=True).start()

	webview.create_window(
		"Activity Report",
		"http://127.0.0.1:8000",
		width=1000,
		height=700
	)

	webview.start()
