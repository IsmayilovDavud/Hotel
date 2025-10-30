import { Link } from "react-router-dom";
import { rooms } from "../../data/rooms";

export default function Home() {
  const availableRooms = rooms.filter((r) => r.status === "available");

  return (
    <div className="w-full">
      {/* Banner */}
      <section className="relative bg-[url('https://images.unsplash.com/photo-1501117716987-c8e1ecb2109f?w=1600&q=80')] bg-cover bg-center h-[400px] flex items-center justify-center text-white rounded-lg shadow-md">
        <div className="bg-black/50 w-full h-full absolute top-0 left-0 rounded-lg"></div>
        <div className="relative text-center z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-3">
            🏨 Xoş gəlmisiniz — DreamStay Hotel
          </h1>
          <p className="text-lg md:text-xl mb-5">
            Rahatlıq, keyfiyyət və zövq bir yerdə.
          </p>
          <Link
            to="/rooms"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md font-semibold transition"
          >
            Otaqlara bax
          </Link>
        </div>
      </section>

      {/* About section */}
      <section className="mt-10 text-center px-4 md:px-10">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Bizim Haqqımızda</h2>
        <p className="text-gray-600 max-w-3xl mx-auto">
          DreamStay Hotel — şəhərin mərkəzində yerləşən premium istirahət mərkəzidir.
          5 ulduzlu xidmət, dəniz mənzərəli otaqlar, restoran, spa və idman zalları ilə
          qonaqlarımıza unudulmaz təcrübə bəxş edirik.
        </p>
      </section>

      {/* Featured Rooms */}
      <section className="mt-14 px-6 md:px-10">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          🌟 Mövcud otaqlardan bəziləri
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {availableRooms.slice(0, 3).map((room) => (
            <div
              key={room.id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition"
            >
              <img
                src={room.image}
                alt={room.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="text-lg font-bold text-gray-800">{room.name}</h3>
                <p className="text-gray-600 text-sm mt-1">
                  {room.description.slice(0, 60)}...
                </p>
                <p className="text-blue-600 font-semibold mt-2">
                  ${room.price} / gecə
                </p>
                <Link
                  to={`/room/${room.id}`}
                  className="mt-3 inline-block bg-green-600 text-white px-3 py-1 rounded-md hover:bg-green-700 transition"
                >
                  Ətraflı bax
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            to="/rooms"
            className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition"
          >
            Bütün otaqları göstər
          </Link>
        </div>
      </section>

      {/* Footer banner */}
      <section className="mt-16 bg-blue-600 text-white text-center py-10 rounded-lg">
        <h2 className="text-2xl font-semibold mb-2">
          Səyahət planlaşdırırsan?
        </h2>
        <p className="text-lg mb-4">İndi rezerv et və 10% endirim qazan!</p>
        <Link
          to="/rooms"
          className="bg-white text-blue-700 px-5 py-2 rounded-md font-semibold hover:bg-gray-100 transition"
        >
          Rezervasiyaya keç →
        </Link>
      </section>
    </div>
  );
}
