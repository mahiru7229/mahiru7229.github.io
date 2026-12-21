# Hướng dẫn thêm ảnh và video vào The MCW '26 Wiki

Đặt tệp ảnh (`.png`, `.jpg`, `.jpeg`, `.webp`, `.gif`) hoặc video (`.mp4`, `.webm`, `.ogg`) vào thư mục `mcwmcc/media/` này, sau đó chèn vào bất kỳ bài viết nào trong `mcwmcc/docs/`.

## Chèn ảnh (có phóng to Lightbox khi nhấn)

```markdown
![Đấu trường Canal Bridges trong Battle Box](./media/battle-box-canal-bridges.png)
```

*(Có thể dùng đường dẫn tương đối từ bài viết `../../media/ten-anh.png` hoặc `./media/ten-anh.png` — trình đọc tự động chuyển đúng đường dẫn.)*

## Chèn video cục bộ (`.mp4` / `.webm` / `.ogg`)

```markdown
![Pha chuyền mũi tên trong Dodgebolt](./media/dodgebolt-pass.mp4)
```

## Chèn video YouTube

```markdown
![Highlight Ace Race map Clouds](https://www.youtube.com/watch?v=VIDEO_ID)
```

Hỗ trợ cả link rút gọn `https://youtu.be/VIDEO_ID`.

## Hiển thị thư viện nhiều ảnh / video

```markdown
<div class="media-grid">

![Góc nhìn 1](./media/anh-1.png)

![Góc nhìn 2](./media/anh-2.png)

</div>
```
