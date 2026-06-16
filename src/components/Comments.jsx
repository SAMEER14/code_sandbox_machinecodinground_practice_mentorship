import React, { useState } from "react";

function Comments() {
  const initialComments = [
    {
      id: 1,
      text: "Comment A",
      replies: [
        {
          id: 2,
          text: "Reply B",
          replies: [
            {
              id: 3,
              text: "Reply C",
              replies: [],
            },
          ],
        },
      ],
    },
    {
      id: 4,
      text: "Comment D",
      replies: [],
    },
    {
      id: 5,
      text: "Comment E",
      replies: [
        {
          id: 2,
          text: "Reply F",
          replies: [],
        },
      ],
    },
  ];

  const [comments, setComments] = useState(initialComments);

  //
  const [newComment, setNewComment] = useState("");
  const [replyText, setReplyText] = useState("");
  const [replyingTo, setReplyingTo] = useState(null);

  function handleAddComment() {
    if (!newComment.trim()) return;

    const commentObj = {
      id: Date.now(),
      text: newComment,
      replies: [],
    };

    setComments([commentObj, ...comments]);

    setNewComment("");
  }

  //function to render comments
  function renderComments(commentList) {
    //commentList -> comment a, comment d, then replies also added
    //first render current level
    return commentList.map((comment) => (
      <div
        key={comment.id}
        style={{
          marginLeft: "20px",
          paddingLeft: "10px",
          borderLeft: "1px solid gray",
        }}
      >
        <p>{comment.text}</p>

        <button onClick={() => setReplyingTo(comment.id)}>Reply</button>

        {/* DELETE BUTTON */}
        <button
          onClick={() => handleDelete(comment.id)}
          style={{ marginLeft: "10px" }}
        >
          Delete
        </button>

        {replyingTo === comment.id && (
          <div>
            <input
              type="text"
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
            />

            <button onClick={() => handleReply(comment.id)}>
              Submit Reply
            </button>
          </div>
        )}

        {comment.replies.length > 0 && renderComments(comment.replies)}
      </div>
    ));
  }

  //reply function
  function addReply(comments, targetId, replyText) {
    return comments.map((comment) => {
      // Found the target comment
      if (comment.id === targetId) {
        return {
          ...comment,
          replies: [
            {
              id: Date.now(),
              text: replyText,
              replies: [],
            },
            ...comment.replies,
          ],
        };
      }

      // Search deeper in replies
      return {
        ...comment,
        replies: addReply(comment.replies, targetId, replyText),
      };
    });
  }

  function handleReply(commentId) {
    if (!replyText.trim()) return;

    const updatedComments = addReply(comments, commentId, replyText);

    setComments(updatedComments);

    setReplyText("");

    setReplyingTo(null);
  }

  // DELETE COMMENT
  function deleteComment(commentList, targetId) {
    return commentList
      .filter((comment) => comment.id !== targetId)
      .map((comment) => ({
        ...comment,
        replies: deleteComment(comment.replies, targetId),
      }));
  }

  function handleDelete(commentId) {
    const updatedComments = deleteComment(comments, commentId);

    setComments(updatedComments);
  }

  return (
    <>
      <h2>Nested Comments</h2>

      <input
        type="text"
        value={newComment}
        onChange={(e) => setNewComment(e.target.value)}
        placeholder="Add Comment"
      />

      <button onClick={handleAddComment}>Add Comment</button>

      <div>{renderComments(comments)}</div>
    </>
  );
}

// You can only have ONE default export per file
export default Comments;
