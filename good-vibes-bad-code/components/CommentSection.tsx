'use client';

import { useState, useEffect, FormEvent, memo } from 'react';

const CommentList = memo(function CommentList({ comments }: { comments: any[] }) {
  return (
    <div className="space-y-4">
      {comments.map((comment, index) => (
        <div key={index} className="bg-white/5 p-4 rounded-lg border border-white/10 backdrop-blur-sm">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-xs font-bold text-white">
              AU
            </div>
            <span className="text-sm text-gray-400 font-mono">Anonymous User says:</span>
          </div>
          
          <div 
            className="text-gray-200 prose prose-invert max-w-none font-sans"
            dangerouslySetInnerHTML={{ __html: comment.content }} 
          />
        </div>
      ))}
      {comments.length === 0 && (
        <div className="text-center text-gray-500 py-8">
          No comments yet. Be the first to say something absurd!
        </div>
      )}
    </div>
  );
});

export default function CommentSection({ productId }: { productId: string }) {
  const [comments, setComments] = useState<any[]>([]);
  const [newComment, setNewComment] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch(`/api/comments?productId=${productId}`)
      .then((res) => res.json())
      .then((data) => setComments(data))
      .catch(err => console.error("Failed to load comments", err));
  }, [productId]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    setLoading(true);
    await fetch('/api/comments', {
      method: 'POST',
      body: JSON.stringify({ content: newComment, productId }),
    });
    
    // Refresh comments
    const res = await fetch(`/api/comments?productId=${productId}`);
    const data = await res.json();
    setComments(data);
    
    setNewComment('');
    setLoading(false);
  };

  return (
    <div className="mt-12 max-w-2xl mx-auto">
      <div className="mb-8 p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-lg text-yellow-200/80 text-sm font-mono">
        <span className="text-yellow-400 font-bold">WARNING:</span> This comment section is intentionally vulnerable to Stored XSS. 
        Try payloads like <code>&lt;img src=x onerror=alert(1)&gt;</code>
      </div>

      <h2 className="text-2xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">
        Community Feedback
      </h2>

      <form onSubmit={handleSubmit} className="mb-10 space-y-4">
        <textarea
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          placeholder="Share your thoughts..."
          className="w-full h-32 bg-black/40 border border-white/10 rounded-xl p-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all resize-none"
        />
        <div className="flex justify-end">
          <button 
            type="submit" 
            disabled={loading}
            className="px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-full hover:opacity-90 transition-opacity disabled:opacity-50"
          >
            {loading ? 'Posting...' : 'Post Message'}
          </button>
        </div>
      </form>

      <CommentList comments={comments} />
    </div>
  );
}
