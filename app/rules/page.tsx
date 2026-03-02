// app/rules/page.tsx
"use client";

const pdfFile = "/files/pdf1.pdf"; // public дотор байгаа PDF
const wordFiles = [
  { name: "Цол", path: "/files/file1.docx" },
  { name: "МШХ-ны шагналын төсөл", path: "/files/file2.docx" },
];

export default function RulesPage() {
  return (
    <div className="container mx-auto min-h-screen p-6">
      <h1 className="text-3xl font-bold text-gray-700 py-8">Дүрэм журам</h1>
      {/* Word Files */}
      <div>
        <h2 className="text-xl font-semibold mb-2"></h2>
        <ul className="list-disc pl-5 space-y-1">
          {wordFiles.map((file, idx) => (
            <li key={idx}>
              <a
                href={file.path}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                {file.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
      {/* PDF Preview */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-2">PDF Preview</h2>
        <iframe src={pdfFile} className="w-full h-[600px] border"></iframe>
      </div>
    </div>
  );
}
