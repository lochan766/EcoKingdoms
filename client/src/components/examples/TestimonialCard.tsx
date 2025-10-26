import TestimonialCard from '../TestimonialCard';

export default function TestimonialCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 max-w-6xl mx-auto">
      <TestimonialCard
        quote="The team at NH Wallpaper transformed our dining room beyond our expectations. Their attention to detail and professionalism was outstanding."
        name="Sarah Mitchell"
        location="Bedford, NH"
        rating={5}
      />
      <TestimonialCard
        quote="Excellent work! They helped us choose the perfect wallpaper and the installation was flawless. Highly recommend their services."
        name="David Chen"
        location="Nashua, NH"
        rating={5}
      />
    </div>
  );
}
