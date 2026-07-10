from collections import deque
import logging

SessionLog_buffer = deque(maxlen=500)

class BufferHandler(logging.Handler):
	def emit(self, record):
		SessionLog_buffer.append(self.format(record))

handler = BufferHandler()
handler.setFormatter(logging.Formatter(
	"%(asctime)s %(levelname)s %(message)s"
))

logging.basicConfig(
#	level=logging.INFO,
	handlers=[handler]
)
