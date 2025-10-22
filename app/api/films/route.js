export async function GET() {
  const films = [
    {
      _id: "1",
      title: "Inception",
      description: "Film tentang mimpi di dalam mimpi.",
      rating: 4.8,
      image: "/images/inception.jpg",
    },
    {
      _id: "2",
      title: "Interstellar",
      description: "Petualangan melintasi ruang dan waktu.",
      rating: 4.7,
      image: "/images/interstellar.jpg",
    },
  ];
  return Response.json(films);
}
