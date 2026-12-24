"""Mô hình của bài. Mỗi hàm một mô hình, trùng tên trong video.json "ban_3d". Vật và chuyển động: may/sa-ban/vat.py"""
import vat
from vat import *


def mo(moc):
    """Khởi đầu: một người đứng sẵn, từng quân được đặt xuống theo lời."""
    vat.nua_khung(); quan(-1.5, -.1, 0, 1.1, V['thach'], 0, 0, 0); ranh(-1.3, -.1, 1.6, -.1, .10)
    for i, (x, y) in enumerate([(-.35, -.12), (.45, -.05), (1.25, -.12)]): dat_xuong(quan(x, y, 0, .95), .5 + i * .45)
