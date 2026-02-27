import React from "react";
import SectionTittle from "../../components/typography/SectionTittle";
import EventCard from "../../components/Card/EventCard";

const EventsCardData = [
  {
    _id: 8736,
    img: "frame.png",
    title: "Legends Of The Green",
    descrip:
      "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters...",
    date: "February 22, 2025 ",
    time: "12:00 PM to 8:30 PM ET",
    location: "1290 New Baltimore, MI, USA",
  },

  {
    _id: 7567,
    img: "frame.png",
    title: "Legends Of The Green",
    descrip:
      "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters...",
    date: "February 22, 2025 ",
    time: "12:00 PM to 8:30 PM ET",
    location: "1290 New Baltimore, MI, USA",
  },

  {
    _id: 867685,
    img: "frame.png",
    title: "Legends Of The Green",
    descrip:
      "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters...",
    date: "February 22, 2025 ",
    time: "12:00 PM to 8:30 PM ET",
    location: "1290 New Baltimore, MI, USA",
  },
];

const EventsUI = () => (
  <div className="py-4 md:py-9">
    <SectionTittle
      heading="Experience the Green Revolution"
      descrip="We deliver premium cannabis crafted with care and rooted in Detroit’s spirit. Explore our collection and experience the difference."
    />
    <div className="_container grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4">
      {EventsCardData.map(
        ({ _id, img, title, descrip, date, time, location }: any) => (
          <EventCard
            key={_id}
            _id={_id}
            img={img}
            title={title}
            descrip={descrip}
            date={date}
            time={time}
            location={location}
          />
        )
      )}
    </div>
  </div>
);

export default EventsUI;
