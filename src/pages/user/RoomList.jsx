import { rooms } from "../../data/rooms";
import RoomCard from "../../components/RoomCard";

export default function RoomList() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {rooms.map((room) => (
        <RoomCard key={room.id} room={room} />
      ))}
    </div>
  );
}
