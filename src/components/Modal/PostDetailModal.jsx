import React, { useCallback, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import {
  FaArrowLeft,
  FaBookmark,
  FaCircleCheck,
  FaHeart,
  FaRegBookmark,
  FaRegComment,
  FaRegHeart,
  FaRegPaperPlane,
  FaTrash,
} from "react-icons/fa6";
import { confirmModal } from "./AlertModal";
import Modal from "./Modal";
import { useComments, useDetailPost } from "../../config/redux/hooks";
import { deletePost } from "../../config/redux/actions/postAction";
import {
  createComment,
  deleteComment,
} from "../../config/redux/actions/commentAction";
import { getUserNick } from "../../config/storage";
import { usePostInteractions } from "../../hooks/usePostInteractions";
import CarouselImg from "../Carousel/CarouselImg";
import Button from "../Button/Button";
import Avatar from "../Avatar/Avatar";
import MenuPost from "../Menu/MenuPost";
import Form from "../Form/Form";

const PostDetailModal = () => {
  const { postId } = useParams();
  const navigate = useNavigate();
  const currentUserNick = getUserNick();

  const [commentRefetch, setCommentRefetch] = useState(0);
  const [likedComments, setLikedComments] = useState(() => new Set());

  const { postDetail: post, isLoading: postLoading } = useDetailPost(postId);
  const { comments, isLoading: commentsLoading } = useComments(
    postId,
    commentRefetch,
  );

  const {
    likesCount,
    isLiked,
    isSaved,
    handleToggleLike,
    handleToggleSave,
    handleSharePost,
  } = usePostInteractions({
    postId,
    initialLikesCount: post?.likes_count,
    initialIsLiked: post?.is_liked,
    initialIsSaved: post?.is_saved,
  });

  const handleToggleCommentLike = (key) => {
    setLikedComments((prev) => {
      const next = new Set(prev);
      if (next.has(key)) {
        next.delete(key);
      } else {
        next.add(key);
      }
      return next;
    });
  };
  const commentForm = useForm({
    defaultValues: {
      comment_text: "",
    },
  });
  const {
    register,
    watch,
    reset,
    formState: { isSubmitting },
  } = commentForm;
  const commentText = watch("comment_text");

  const dialogRef = useRef(null);
  const closingRef = useRef(false);

  const handleClose = useCallback(() => {
    if (closingRef.current) return;
    closingRef.current = true;
    navigate(-1);
  }, [navigate]);

  const isOwner = Boolean(
    post?.user_nickname &&
    currentUserNick &&
    post.user_nickname === currentUserNick,
  );
  const postImages = post?.post_images?.length
    ? post.post_images
    : post?.post_image
      ? [post.post_image]
      : [];

  const handleSubmitComment = async (values) => {
    const text = values.comment_text?.trim();
    if (!text) return;

    const created = await createComment({
      comment_text: text,
      post_id: postId,
    });
    if (created) {
      reset();
      setCommentRefetch((n) => n + 1);
    }
  };

  const handleDeletePost = async () => {
    const confirmed = await confirmModal({
      target: dialogRef.current || undefined,
      title: "Delete post?",
      text: "This action cannot be undone.",
    });
    if (!confirmed) return;

    const deleted = await deletePost(postId);
    if (deleted) {
      handleClose();
    }
  };

  const handleDeleteComment = async (commentId) => {
    const confirmed = await confirmModal({
      target: dialogRef.current || undefined,
      title: "Delete comment?",
      text: "This action cannot be undone.",
    });
    if (!confirmed) return;

    const deleted = await deleteComment(commentId);
    if (deleted) {
      setCommentRefetch((n) => n + 1);
    }
  };

  return (
    <Modal
      ref={dialogRef}
      open
      onClose={handleClose}
      ariaLabel="Post detail"
      contentClassName="h-5/6 minmd:rounded-lg flex md:w-full md:h-full mx-16 md:mx-0 max-w-5xl w-full"
    >
      {postLoading && !post ? (
        <div className="w-full flex items-center justify-center">
          <p className="text-gray-500">Loading post...</p>
        </div>
      ) : !post ? (
        <div className="w-full flex flex-col items-center justify-center gap-4">
          <p className="text-gray-500">Post not found.</p>
          <Button variant="secondary" size="sm" onClick={handleClose}>
            Close
          </Button>
        </div>
      ) : (
        <>
          <section className="flex-1 bg-black/5 flex items-center justify-center md:hidden overflow-hidden">
            {postImages.length > 1 ? (
              <CarouselImg images={postImages} />
            ) : (
              postImages[0] && (
                <img
                  src={postImages[0]}
                  alt="post"
                  width={600}
                  height={600}
                  className="max-h-full w-full aspect-square object-contain"
                />
              )
            )}
          </section>

          <section className="minmd:border-s dark:border-gray-800 md:h-full minmd:w-[448px] md:w-full flex flex-col">
            <div className="flex py-1 minmd:p-3 justify-between items-center border-b border-gray-200 dark:border-gray-800">
              <div className="flex w-full items-center justify-between">
                <div className="minmd:hidden">
                  <Button
                    variant="icon"
                    size="sm"
                    onClick={handleClose}
                    aria-label="Back"
                    className="text-xl"
                  >
                    <FaArrowLeft />
                  </Button>
                </div>
                <Link
                  to={`/${post.user_nickname}`}
                  className="flex items-center"
                >
                  <Avatar
                    src={post.user_photo}
                    size="md"
                    alt={post.user_nickname || "profilePic"}
                    className="cursor-pointer"
                  />
                  <p className="font-semibold cursor-pointer px-2 flex items-center gap-1">
                    <span>{post.user_nickname}</span>
                    {post.is_verified_badge && (
                      <FaCircleCheck
                        className="text-blue-500 text-xs"
                        aria-label="Verified"
                      />
                    )}
                  </p>
                </Link>
                {/* </div>
              <div className="text-xl"> */}
                <MenuPost
                  id={postId}
                  menuId="post-detail-menu"
                  isOwner={isOwner}
                  onDelete={handleDeletePost}
                  container={() => dialogRef.current}
                />
              </div>
            </div>

            {postImages.length > 0 && (
              <div className="minmd:hidden bg-black/5">
                {postImages.length > 1 ? (
                  <CarouselImg images={postImages} />
                ) : (
                  <img
                    src={postImages[0]}
                    alt="post"
                    className="w-full max-h-96 object-contain"
                  />
                )}
              </div>
            )}

            {post.post_captions && (
              <div className="px-3 py-2 border-b border-gray-200 dark:border-gray-800 text-sm bg-gray-50 dark:bg-[#14171d]">
                <span className="font-semibold pe-1">{post.user_nickname}</span>
                {post.post_captions}
              </div>
            )}

            {comments.length === 0 ? (
              <div className="justify-center items-center flex flex-1 w-full bg-blue-gray-50 dark:bg-[#11141a]">
                <p className="text-gray-600 dark:text-gray-400">
                  {commentsLoading ? "Loading comments..." : "No comments yet."}
                </p>
              </div>
            ) : (
              <div className="overflow-auto overscroll-contain bg-blue-gray-50 dark:bg-[#11141a] flex-1">
                {comments.map((comment, i) => (
                  <div
                    key={comment.comment_id ?? i}
                    className="flex p-3 justify-between items-center"
                  >
                    <div className="flex items-center">
                      <Avatar
                        size="sm"
                        alt={comment.user_nickname || "profilePic"}
                      />
                      <p className="font-normal px-2 text-sm">
                        <span className="font-semibold pe-1">
                          {comment.user_nickname}
                        </span>
                        {comment.comment_text}
                      </p>
                    </div>
                    <div className="flex items-center gap-1 text-gray-500">
                      {comment.user_nickname === currentUserNick &&
                        comment.comment_id && (
                          <Button
                            variant="icon"
                            size="sm"
                            aria-label="Delete comment"
                            onClick={() =>
                              handleDeleteComment(comment.comment_id)
                            }
                            className="hover:text-red-600"
                          >
                            <FaTrash />
                          </Button>
                        )}
                      <Button
                        variant="icon"
                        size="sm"
                        aria-label={
                          likedComments.has(comment.comment_id ?? i)
                            ? "Unlike comment"
                            : "Like comment"
                        }
                        onClick={() =>
                          handleToggleCommentLike(comment.comment_id ?? i)
                        }
                        className="hover:text-gray-700"
                      >
                        {likedComments.has(comment.comment_id ?? i) ? (
                          <FaHeart className="text-red-500" />
                        ) : (
                          <FaRegHeart />
                        )}
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <section className="bottom-0 w-full border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-[#181b21]">
              <div className="flex justify-between minmd:m-2">
                <div className="flex minmd:space-x-2">
                  <Button
                    variant="icon"
                    aria-label={isLiked ? "Unlike post" : "Like post"}
                    onClick={handleToggleLike}
                    className="hover:text-gray-500"
                  >
                    {isLiked ? (
                      <FaHeart className="text-red-500" />
                    ) : (
                      <FaRegHeart />
                    )}
                  </Button>
                  <Button variant="icon">
                    <label
                      htmlFor="comment"
                      className="inline-flex items-center justify-center md:min-w-[44px] md:min-h-[44px] hover:text-gray-500"
                    >
                      <FaRegComment />
                    </label>
                  </Button>
                  <Button
                    variant="icon"
                    aria-label="Share post"
                    onClick={handleSharePost}
                    className="hover:text-gray-500"
                  >
                    <FaRegPaperPlane />
                  </Button>
                </div>
                <Button
                  variant="icon"
                  aria-label={isSaved ? "Remove bookmark" : "Bookmark post"}
                  onClick={handleToggleSave}
                  className="hover:text-gray-500"
                >
                  {isSaved ? <FaBookmark /> : <FaRegBookmark />}
                </Button>
              </div>
              <p className="px-3 pb-2 text-xs font-semibold">
                {likesCount} {likesCount === 1 ? "like" : "likes"}
              </p>
              <Form
                methods={commentForm}
                onSubmit={handleSubmitComment}
                className="mx-1 mb-1 flex items-center gap-2"
              >
                <input
                  type="text"
                  placeholder="Add comment..."
                  className="bg-transparent text-gray-900 dark:text-gray-100 dark:placeholder:text-gray-400 outline-none w-full rounded px-1.5 py-1 focus-visible:ring-2 focus-visible:ring-blue-500/50"
                  id="comment"
                  aria-label="Add comment input"
                  {...register("comment_text", {
                    validate: (val) => Boolean(val?.trim()),
                  })}
                />
                <Button
                  type="submit"
                  variant="ghost"
                  size="sm"
                  loading={isSubmitting}
                  disabled={!commentText?.trim()}
                  aria-label="Send button"
                >
                  Send
                </Button>
              </Form>
            </section>
          </section>
        </>
      )}
    </Modal>
  );
};

export default PostDetailModal;
