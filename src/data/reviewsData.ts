export const reviews = Array.from({ length: 48 }).map((_, i) => ({
  id: i + 1,
  name: ["Priya Sharma", "Rahul K.", "Amit Patel", "Sneha Rao", "Vikram S.", "Anjali Desai", "Ramesh T.", "Kavita Menen", "Suresh P.", "Neha B.", "Deepika V.", "Rajesh M.", "Ananya K."][i % 13],
  location: ["Mumbai", "Delhi", "Bangalore", "Pune", "Hyderabad", "Chennai", "Kochi", "Ahmedabad", "Jaipur", "Kolkata"][i % 10],
  rating: (i % 8 === 0) ? 4 : 5,
  date: new Date(Date.now() - Math.floor(Math.random() * 10000000000)).toISOString().split('T')[0],
  verified: i % 4 !== 0,
  comment: [
    "I've been using this consistently for about two months now. The difference is honestly night and day. The ingredient list is incredibly clean and authentic to traditional Ayurvedic practices. I used to struggle with severe thinning, but this has fortified my roots significantly. Worth every single penny.",
    "Saw this extensively reviewed on Instagram and decided to give it a shot after a lot of hesitation. It actually works leaps and bounds better than my previous clinical supplement. I noticed my energy levels are more sustained throughout the day and the hair fall in the shower is minimal now.",
    "The packaging is pristine and delivery was quick. The tablets are perfectly sized and easy to swallow, unlike some other herbal supplements that leave a chalky aftertaste. I genuinely look forward to taking this every morning. Highly recommended!",
    "It might seem a bit expensive initially, but the superior quality thoroughly justifies the price tag. I will absolutely be subscribing for monthly delivery. If you are dealing with premature greying like I was, you need to have patience, but this formulation delivers real results over 3-4 weeks.",
    "My certified nutritionist specifically recommended this brand over the alternatives. I am extremely happy with the results so far. My sleep cycle feels more regulated and the overall vitality boost is noticeable. It is rare to find such unadulterated Ayurvedic mixtures in tablet form today.",
    "Clean, natural, and absolutely no weird herbal aftertaste. Exactly what I was looking for to supplement my fast-paced lifestyle. I've already gifted a bottle to my mother and she loves it just as much. The fact that it's GMP certified gives me a lot of peace of mind.",
    "I have repurchased this 4 times already. It has officially become a non-negotiable staple in my morning routine. Beyond just hair health, I feel a robust improvement in my general immunity. It's refreshing to see a brand deliver exactly what they promise without any gimmicks.",
    "A solid, reliable product. It does exactly what it claims to do without causing any acidity or side effects, which was my main concern with heavy Ayurvedic tablets. The customer service was also very prompt when I had a question about dosage. 10/10 experience."
  ][i % 8],
  images: i % 2 === 0 ? [`https://picsum.photos/seed/${i + 500}/400/300`] : [],
  helpful: Math.floor(Math.random() * 85),
  avatar: `https://randomuser.me/api/portraits/${i % 2 === 0 ? 'women' : 'men'}/${(i % 70) + 1}.jpg`
}));

export const liveStats = {
  viewing: 284,
  purchased24h: 41,
  totalReviews: 842,
  averageRating: 4.8,
  recommendationRate: 96,
  satisfaction: 98,
  ratingBreakdown: {
    5: 75,
    4: 15,
    3: 7,
    2: 2,
    1: 1
  }
};
