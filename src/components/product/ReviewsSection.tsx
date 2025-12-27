import { Star } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { collection, addDoc, query, orderBy, onSnapshot, Timestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAuth } from "@/context/AuthContext";

interface Review {
    id: string;
    name: string;
    rating: number;
    date: any; // Firestore Timestamp
    title: string;
    content: string;
    userId: string;
}

const ReviewsSection = ({ productId }: { productId: number }) => {
    const { user } = useAuth();
    const [reviews, setReviews] = useState<Review[]>([]);
    const [isWritingReview, setIsWritingReview] = useState(false);
    const [newReview, setNewReview] = useState({ title: "", content: "", rating: 5 });

    useEffect(() => {
        if (!productId) return;

        const reviewsRef = collection(db, `products/${productId}/reviews`);
        const q = query(reviewsRef, orderBy("date", "desc"));

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const fetchedReviews: Review[] = [];
            snapshot.forEach((doc) => {
                fetchedReviews.push({ id: doc.id, ...doc.data() } as Review);
            });
            setReviews(fetchedReviews);
        });

        return () => unsubscribe();
    }, [productId]);

    const handleSubmitReview = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user) {
            toast.error("Please login to write a review");
            return;
        }
        if (!newReview.title || !newReview.content) {
            toast.error("Please fill in all fields");
            return;
        }

        try {
            await addDoc(collection(db, `products/${productId}/reviews`), {
                name: user.name,
                userId: user.id,
                rating: newReview.rating,
                title: newReview.title,
                content: newReview.content,
                date: Timestamp.now()
            });

            setIsWritingReview(false);
            setNewReview({ title: "", content: "", rating: 5 });
            toast.success("Review submitted successfully!");
        } catch (error) {
            console.error("Error submitting review", error);
            toast.error("Failed to submit review");
        }
    };

    const formatDate = (timestamp: any) => {
        if (!timestamp) return "";
        const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
        return date.toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });
    };

    return (
        <section className="py-12 border-t border-border">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h2 className="text-xl font-normal text-foreground mb-1">Customer Reviews</h2>
                    <div className="flex items-center gap-2">
                        <div className="flex">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <Star key={star} size={16} className={`text-primary ${star <= (reviews.reduce((acc, r) => acc + r.rating, 0) / (reviews.length || 1)) ? "fill-primary" : ""}`} />
                            ))}
                        </div>
                        <span className="text-sm text-muted-foreground">{reviews.length} Reviews</span>
                    </div>
                </div>
                <Button variant="outline" onClick={() => setIsWritingReview(!isWritingReview)}>
                    Write a Review
                </Button>
            </div>

            {isWritingReview && (
                <form onSubmit={handleSubmitReview} className="bg-muted/30 p-6 rounded-lg mb-8 animate-in fade-in slide-in-from-top-4">
                    <h3 className="text-lg font-medium mb-4">Write your review</h3>
                    <div className="grid gap-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm">Name</label>
                                <Input
                                    value={user?.name || "Guest"}
                                    disabled
                                    className="bg-muted"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm">Rating</label>
                                <div className="flex gap-1 pt-2">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <button
                                            key={star}
                                            type="button"
                                            onClick={() => setNewReview({ ...newReview, rating: star })}
                                        >
                                            <Star
                                                size={20}
                                                className={star <= newReview.rating ? "fill-primary text-primary" : "text-muted-foreground"}
                                            />
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm">Review Title</label>
                            <Input
                                value={newReview.title}
                                onChange={(e) => setNewReview({ ...newReview, title: e.target.value })}
                                placeholder="Summarize your experience"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm">Review Content</label>
                            <Textarea
                                value={newReview.content}
                                onChange={(e) => setNewReview({ ...newReview, content: e.target.value })}
                                placeholder="What did you like or dislike?"
                                rows={4}
                            />
                        </div>

                        <div className="flex gap-2 justify-end mt-2">
                            <Button type="button" variant="ghost" onClick={() => setIsWritingReview(false)}>Cancel</Button>
                            <Button type="submit">Submit Review</Button>
                        </div>
                    </div>
                </form>
            )}

            <div className="space-y-8">
                {reviews.length === 0 ? (
                    <p className="text-muted-foreground text-sm">No reviews yet. Be the first to review!</p>
                ) : (
                    reviews.map((review) => (
                        <div key={review.id} className="border-b border-border pb-8 last:border-0 last:pb-0">
                            <div className="flex justify-between items-start mb-2">
                                <div className="flex items-center gap-2">
                                    <div className="flex">
                                        {[1, 2, 3, 4, 5].map((star) => (
                                            <Star
                                                key={star}
                                                size={14}
                                                className={star <= review.rating ? "fill-primary text-primary" : "text-muted-foreground"}
                                            />
                                        ))}
                                    </div>
                                    <h4 className="font-medium text-foreground">{review.title}</h4>
                                </div>
                                <span className="text-xs text-muted-foreground">{formatDate(review.date)}</span>
                            </div>
                            <p className="text-muted-foreground text-sm leading-relaxed mb-2">{review.content}</p>
                            <p className="text-xs text-muted-foreground font-medium">{review.name}</p>
                        </div>
                    ))
                )}
            </div>
        </section>
    );
};

export default ReviewsSection;
