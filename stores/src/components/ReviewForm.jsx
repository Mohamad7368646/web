import React, { useState, useEffect } from 'react';
import { Star, Send, AlertCircle, CheckCircle, Shield } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Alert, AlertDescription } from './ui/alert';
import { Badge } from './ui/badge';

const ReviewForm = ({ productId, userId, onReviewSubmitted }) => {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');
  const [canReview, setCanReview] = useState(false);
  const [isVerifiedBuyer, setIsVerifiedBuyer] = useState(false);
  const [hasExistingReview, setHasExistingReview] = useState(false);
  const [existingReview, setExistingReview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (userId && productId) {
      checkReviewEligibility();
    }
  }, [userId, productId]);

  const checkReviewEligibility = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/users/${userId}/can-review/${productId}`);
      
      if (!response.ok) {
        throw new Error('Failed to check review eligibility');
      }
      
      const data = await response.json();
      setCanReview(data.can_review);
      setIsVerifiedBuyer(data.is_verified_buyer);
      setHasExistingReview(data.has_existing_review);
      setExistingReview(data.existing_review);
      
      // If user has existing review, populate the form
      if (data.existing_review) {
        setRating(data.existing_review.rating);
        setComment(data.existing_review.comment || '');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    
    if (rating === 0) {
      setError('Please select a rating');
      return;
    }

    try {
      setSubmitting(true);
      setError(null);
      
      const response = await fetch(`/api/products/${productId}/reviews`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          user_id: userId,
          rating,
          comment: comment.trim()
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to submit review');
      }

      const newReview = await response.json();
      setSuccess(true);
      setCanReview(false);
      setHasExistingReview(true);
      setExistingReview(newReview);
      
      // Call callback to refresh reviews list
      if (onReviewSubmitted) {
        onReviewSubmitted(newReview);
      }
      
      // Clear success message after 3 seconds
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const renderStars = (currentRating, interactive = false) => {
    const stars = [];
    
    for (let i = 1; i <= 5; i++) {
      const filled = i <= (interactive ? (hoverRating || rating) : currentRating);
      
      stars.push(
        <Star
          key={i}
          className={`w-8 h-8 cursor-pointer transition-colors ${
            filled 
              ? 'fill-yellow-400 text-yellow-400' 
              : 'text-gray-300 hover:text-yellow-300'
          }`}
          onClick={interactive ? () => setRating(i) : undefined}
          onMouseEnter={interactive ? () => setHoverRating(i) : undefined}
          onMouseLeave={interactive ? () => setHoverRating(0) : undefined}
        />
      );
    }
    return stars;
  };

  if (loading) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="animate-pulse space-y-4">
            <div className="h-4 bg-gray-200 rounded w-1/3"></div>
            <div className="h-20 bg-gray-200 rounded"></div>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!userId) {
    return (
      <Card>
        <CardContent className="p-6">
          <Alert>
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              Please sign in to leave a review.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    );
  }

  if (!isVerifiedBuyer) {
    return (
      <Card>
        <CardContent className="p-6">
          <Alert>
            <Shield className="h-4 w-4" />
            <AlertDescription>
              Only verified buyers can leave reviews. Purchase this product to share your experience.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    );
  }

  if (hasExistingReview && !canReview) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-green-600" />
            Your Review
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Badge variant="secondary">
                <Shield className="w-3 h-3 mr-1" />
                Verified Buyer
              </Badge>
            </div>
            
            <div className="flex items-center gap-2">
              <div className="flex gap-1">
                {renderStars(existingReview.rating)}
              </div>
              <span className="text-sm text-gray-600">
                {new Date(existingReview.created_at).toLocaleDateString()}
              </span>
            </div>
            
            {existingReview.comment && (
              <p className="text-gray-700 bg-gray-50 p-3 rounded-lg">
                "{existingReview.comment}"
              </p>
            )}
            
            <p className="text-sm text-gray-600">
              Thank you for your review! You can only review each product once.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Star className="w-5 h-5" />
          Write a Review
          <Badge variant="secondary" className="ml-2">
            <Shield className="w-3 h-3 mr-1" />
            Verified Buyer
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmitReview} className="space-y-6">
          {/* Rating Selection */}
          <div className="space-y-2">
            <label className="text-sm font-medium">
              Rating <span className="text-red-500">*</span>
            </label>
            <div className="flex gap-1">
              {renderStars(rating, true)}
            </div>
            {rating > 0 && (
              <p className="text-sm text-gray-600">
                {rating === 1 && "Poor"}
                {rating === 2 && "Fair"}
                {rating === 3 && "Good"}
                {rating === 4 && "Very Good"}
                {rating === 5 && "Excellent"}
              </p>
            )}
          </div>

          {/* Comment */}
          <div className="space-y-2">
            <label htmlFor="comment" className="text-sm font-medium">
              Your Review (Optional)
            </label>
            <Textarea
              id="comment"
              placeholder="Share your experience with this product..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows={4}
              maxLength={1000}
            />
            <p className="text-xs text-gray-500">
              {comment.length}/1000 characters
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {/* Success Message */}
          {success && (
            <Alert className="border-green-200 bg-green-50">
              <CheckCircle className="h-4 w-4 text-green-600" />
              <AlertDescription className="text-green-800">
                Thank you! Your review has been submitted successfully.
              </AlertDescription>
            </Alert>
          )}

          {/* Submit Button */}
          <Button 
            type="submit" 
            disabled={submitting || rating === 0}
            className="w-full"
          >
            {submitting ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Submitting...
              </>
            ) : (
              <>
                <Send className="w-4 h-4 mr-2" />
                Submit Review
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default ReviewForm;

