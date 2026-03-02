"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { Table, Button, Tag, Modal, Input, Checkbox, Upload } from "antd";
import { UploadOutlined } from "@ant-design/icons";
import dynamic from "next/dynamic";

const CKEditor = dynamic(
  () => import("@ckeditor/ckeditor5-react").then((mod) => mod.CKEditor),
  { ssr: false },
);
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";

interface NewsType {
  _id: string;
  title: string;
  content: string;
  banner?: string;
  isPublished: boolean;
}

// Custom upload adapter
function MyUploadAdapterPlugin(editor: any) {
  editor.plugins.get("FileRepository").createUploadAdapter = (loader: any) => {
    return {
      upload: () =>
        loader.file.then(
          (file: File) =>
            new Promise((resolve, reject) => {
              const formData = new FormData();
              formData.append("image", file);

              fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/upload`, {
                method: "POST",
                body: formData,
              })
                .then((res) => res.json())
                .then((res) => resolve({ default: res.imageUrl }))
                .catch((err) => reject(err));
            }),
        ),
    };
  };
}

export default function AdminNews() {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const token =
    typeof window !== "undefined" ? localStorage.getItem("token") : null;

  const [newsList, setNewsList] = useState<NewsType[]>([]);
  const [openCreate, setOpenCreate] = useState(false);

  // Modal state
  const [title, setTitle] = useState("");
  const [bannerFile, setBannerFile] = useState<File | null>(null);
  const [content, setContent] = useState("");
  const [isPublished, setIsPublished] = useState(false);

  // Fetch News
  const fetchNews = async () => {
    try {
      const res = await axios.get(`${API_URL}/api/news`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setNewsList(res.data);
    } catch (err: any) {
      toast.error(err.response?.data?.msg || "Failed to fetch news");
    }
  };

  useEffect(() => {
    fetchNews();
  }, []);

  // Delete News
  const deleteNews = async (id: string) => {
    try {
      await axios.delete(`${API_URL}/api/news/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast.success("News deleted");
      fetchNews();
    } catch (err: any) {
      toast.error(err.response?.data?.msg || "Delete failed");
    }
  };

  // Create News
  const handleCreate = async () => {
    try {
      let bannerPath = "";

      // Upload banner
      if (bannerFile) {
        const formData = new FormData();
        formData.append("image", bannerFile);
        const uploadRes = await axios.post(`${API_URL}/api/upload`, formData);
        bannerPath = uploadRes.data.imageUrl;
      }

      await axios.post(
        `${API_URL}/api/news`,
        {
          title,
          content,
          banner: bannerPath,
          isPublished,
        },
        { headers: { Authorization: `Bearer ${token}` } },
      );

      toast.success("News created");

      // Reset modal state
      setTitle("");
      setBannerFile(null);
      setContent("");
      setIsPublished(false);
      setOpenCreate(false);
      fetchNews();
    } catch (err: any) {
      toast.error(err.response?.data?.msg || "Create failed");
    }
  };

  const columns = [
    {
      title: "№",
      dataIndex: "_id",
      key: "_id",
      render: (_text: string, _record: NewsType, index: number) => index + 1,
      width: 60,
    },
    {
      title: "Title",
      dataIndex: "title",
      key: "title",
      render: (text: string) => <span className="font-semibold">{text}</span>,
    },
    {
      title: "Content",
      dataIndex: "content",
      key: "content",
      render: (text: string) => (
        <div
          className="line-clamp-2"
          dangerouslySetInnerHTML={{ __html: text }}
        />
      ),
    },
    {
      title: "Status",
      dataIndex: "isPublished",
      key: "isPublished",
      render: (isPublished: boolean) =>
        isPublished ? (
          <Tag color="green">Published</Tag>
        ) : (
          <Tag color="orange">Draft</Tag>
        ),
      sorter: (a: NewsType, b: NewsType) =>
        Number(a.isPublished) - Number(b.isPublished),
    },
    {
      title: "Action",
      key: "action",
      render: (_text: any, record: NewsType) => (
        <Button danger size="small" onClick={() => deleteNews(record._id)}>
          Delete
        </Button>
      ),
    },
  ];

  return (
    <div className="w-full h-full mx-auto bg-white border border-gray-200 p-6 rounded-xl shadow-md">
      <h1 className="text-lg font-semibold mb-5">All News</h1>

      <div className="pb-3">
        <Button
          type="primary"
          className="mb-4"
          onClick={() => setOpenCreate(true)}
        >
          Мэдээ нэмэх
        </Button>
      </div>

      <Table
        dataSource={newsList}
        columns={columns}
        rowKey={(record) => record._id}
        bordered
        pagination={{ pageSize: 10 }}
        rowClassName={(record, index) =>
          index % 2 === 0 ? "bg-white" : "bg-gray-50"
        }
      />

      {/* CREATE NEWS MODAL */}
      <Modal
        title="Create News"
        open={openCreate}
        onCancel={() => setOpenCreate(false)}
        footer={null}
        centered
        width={950}
        destroyOnHidden
      >
        <div className="space-y-4 flex flex-col gap-1">
          <div>
            <label className="block mb-1 font-medium">
              Мэдээний баннер зураг
            </label>
            <Upload
              beforeUpload={(file) => {
                setBannerFile(file);
                return false;
              }}
              maxCount={1}
              listType="picture"
            >
              <Button icon={<UploadOutlined />}>Upload Banner</Button>
            </Upload>
          </div>

          <div>
            <label className="block mb-1 font-medium text-gray-700">
              Гарчиг
            </label>
            <Input
              placeholder="Мэдээний гарчиг оруулна уу"
              size="large"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          {/* CKEditor */}
          <div>
            <CKEditor
              editor={ClassicEditor as any}
              data={content}
              config={{
                extraPlugins: [MyUploadAdapterPlugin],
                placeholder: "News content...",
                toolbar: [
                  "heading",
                  "|",
                  "bold",
                  "italic",
                  "link",
                  "bulletedList",
                  "numberedList",
                  "|",
                  "blockQuote",
                  "insertTable",
                  "imageUpload",
                  "undo",
                  "redo",
                ],
                image: {
                  toolbar: [
                    "imageTextAlternative",
                    "imageStyle:full",
                    "imageStyle:side",
                  ],
                },
                table: {
                  contentToolbar: [
                    "tableColumn",
                    "tableRow",
                    "mergeTableCells",
                  ],
                },
              }}
              onChange={(_, editor: any) => setContent(editor.getData())}
            />
          </div>

          <Checkbox
            checked={isPublished}
            onChange={(e) => setIsPublished(e.target.checked)}
          >
            Publish
          </Checkbox>

          <Button type="primary" size="large" block onClick={handleCreate}>
            Create News
          </Button>
        </div>
      </Modal>
    </div>
  );
}
