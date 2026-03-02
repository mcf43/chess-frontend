export default function AboutPage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-5xl mx-auto px-6 py-16">
        {/* Title Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
            Монголын Шатрын Холбоо
          </h1>
          <p className="mt-4 text-lg text-gray-600">
            Mongolian Chess Federation (MCF)
          </p>
        </div>

        {/* Main Description */}
        <div className="bg-white shadow-md rounded-2xl p-8 mb-10">
          <p className="text-gray-700 leading-relaxed text-lg">
            Монголын Шатрын холбоо (Mongolian Chess Federation, товчоор MCF) нь
            Монгол Улс дахь шатрын спортыг хөгжүүлэх, зохион байгуулах, удирдах
            үндэсний төв байгууллага юм.
          </p>
        </div>

        {/* Basic Info Section */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white shadow-md rounded-2xl p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Үндсэн мэдээлэл
            </h2>

            <ul className="space-y-3 text-gray-700">
              <li>
                <span className="font-medium">Албан ёсны нэр:</span> Монголын
                Шатрын холбоо
              </li>
              <li>
                <span className="font-medium">FIDE-д элссэн:</span> 1955 оны 08
                дугаар сарын 10
              </li>
              <li>
                <span className="font-medium">Орчин үеийн шатрын хөгжил:</span>{" "}
                1930-аад оноос
              </li>
            </ul>
          </div>

          <div className="bg-white shadow-md rounded-2xl p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Түүхэн тойм
            </h2>

            <p className="text-gray-700 leading-relaxed">
              Монголд өвөг дээдсийн үеэс монгол шатар уламжлагдан ирсэн ч орчин
              үеийн (олон улсын дүрэмтэй) шатар 1930-аад оноос дэлгэрч эхэлсэн.
            </p>
          </div>
        </div>

        {/* Achievements Section */}
        <div className="bg-blue-50 border border-blue-100 rounded-2xl p-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            Олимпиад ба Амжилт
          </h2>

          <ul className="space-y-4 text-gray-700">
            <li>
              • 1956 онд Москва хотноо болсон Дэлхийн шатрын 12 дугаар
              олимпиадад Монголын баг анх оролцсон.
            </li>
            <li>• Дэлхийн шатрын олимпиадад багаараа 21+ удаа оролцсон.</li>
            <li>• Хувь хүний болон багийн олон амжилтууд гаргасан.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
