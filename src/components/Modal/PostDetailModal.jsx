import React, { useCallback, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import {
  FaArrowLeft,
  FaCircleCheck,
  FaHeart,
  FaRegComment,
  FaRegHeart,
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
import PostActionBar from "../PostActions/PostActionBar";
import Form from "../Form/Form";
import Spinner from "../Spinner/Spinner";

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

  const [deletingCommentId, setDeletingCommentId] = useState(null);

  const handleDeleteComment = async (commentId) => {
    if (deletingCommentId) return;
    const confirmed = await confirmModal({
      target: dialogRef.current || undefined,
      title: "Delete comment?",
      text: "This action cannot be undone.",
    });
    if (!confirmed) return;

    setDeletingCommentId(commentId);
    try {
      const deleted = await deleteComment(commentId);
      if (deleted) {
        setCommentRefetch((n) => n + 1);
      }
    } finally {
      setDeletingCommentId(null);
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
        <div
          role="status"
          aria-label="Loading post"
          className="flex h-full w-full flex-1 animate-pulse flex-col minmd:flex-row"
        >
          <div className="flex-1 bg-gray-200 dark:bg-gray-800 md:max-h-[42svh]" />
          <div className="flex w-full flex-col gap-4 border-gray-200 p-4 dark:border-gray-800 minmd:w-[448px] minmd:border-s">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-gray-200 dark:bg-gray-800" />
              <div className="h-4 w-32 rounded bg-gray-200 dark:bg-gray-800" />
            </div>
            <div className="flex flex-1 flex-col gap-3 pt-2">
              <div className="h-3.5 w-3/4 rounded bg-gray-200 dark:bg-gray-800" />
              <div className="h-3.5 w-1/2 rounded bg-gray-200 dark:bg-gray-800" />
              <div className="mt-4 flex justify-center">
                <Spinner size={24} />
              </div>
            </div>
          </div>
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

          <section className="minmd:border-s dark:border-gray-800 md:h-full md:overflow-y-auto minmd:w-[448px] md:w-full flex flex-col">
            <div className="flex items-center justify-between border-b border-gray-200 px-3 py-2 dark:border-gray-800">
              <div className="flex min-w-0 items-center gap-2">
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
                  className="flex min-w-0 items-center"
                >
                  <Avatar
                    src={post.user_photo}
                    size="md"
                    alt={post.user_nickname || "profilePic"}
                    className="cursor-pointer"
                  />
                  <p className="flex cursor-pointer items-center gap-1 px-2 font-semibold">
                    <span className="truncate">{post.user_nickname}</span>
                    {post.is_verified_badge && (
                      <FaCircleCheck
                        className="flex-shrink-0 text-xs text-blue-500"
                        aria-label="Verified"
                      />
                    )}
                  </p>
                </Link>
              </div>
              <MenuPost
                id={postId}
                menuId="post-detail-menu"
                isOwner={isOwner}
                onDelete={handleDeletePost}
                container={() => dialogRef.current}
              />
            </div>

            {postImages.length > 0 && (
              <div className="minmd:hidden flex-shrink-0 bg-black/5">
                {postImages.length > 1 ? (
                  <CarouselImg images={postImages} />
                ) : (
                  <img
                    src={postImages[0]}
                    alt="post"
                    className="w-full max-h-[38svh] object-contain"
                  />
                )}
              </div>
            )}

            {post.post_captions && (
              <div className="px-3 py-2 border-b border-gray-200 dark:border-gray-800 text-sm bg-gray-50 dark:bg-[#14171d] break-words">
                <span className="font-semibold pe-1">{post.user_nickname}</span>
                {post.post_captions}
              </div>
            )}

            {comments.length === 0 ? (
              <div className="flex min-h-[140px] w-full flex-1 items-center justify-center bg-gray-50 dark:bg-[#11141a]">
                {commentsLoading ? (
                  <Spinner size={22} />
                ) : (
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    No comments yet.
                  </p>
                )}
              </div>
            ) : (
              <div className="min-h-[140px] flex-1 overflow-auto overscroll-contain bg-gray-50 dark:bg-[#11141a]">
                {comments.map((comment, i) => (
                  <div
                    key={comment.comment_id ?? i}
                    className="flex items-center justify-between gap-2 p-3"
                  >
                    <div className="flex min-w-0 items-center">
                      <Avatar
                        src={comment.user_photo}
                        size="sm"
                        alt={comment.user_nickname || "profilePic"}
                      />
                      <p className="min-w-0 break-words px-2 text-sm font-normal">
                        <Link
                          to={`/${comment.user_nickname}`}
                          className="pe-1 font-semibold hover:underline"
                        >
                          {comment.user_nickname}
                        </Link>
                        {comment.comment_text}
                      </p>
                    </div>
                    <div className="flex flex-shrink-0 items-center gap-2 text-gray-500">
                      {comment.user_nickname === currentUserNick &&
                        comment.comment_id && (
                          <Button
                            variant="icon"
                            size="sm"
                            aria-label="Delete comment"
                            loading={deletingCommentId === comment.comment_id}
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
              <PostActionBar
                isLiked={isLiked}
                isSaved={isSaved}
                onToggleLike={handleToggleLike}
                onToggleSave={handleToggleSave}
                onShare={handleSharePost}
                className="px-2 pt-2 pb-1"
                commentControl={
                  <Button
                    variant="icon"
                    component="label"
                    htmlFor="comment"
                    aria-label="Add comment"
                    sx={{ cursor: "pointer" }}
                    className="text-xl text-gray-900 transition-transform hover:text-gray-500 active:scale-95 dark:text-gray-100 dark:hover:text-gray-300"
                  >
                    <FaRegComment />
                  </Button>
                }
              />
              <p className="px-3 pb-2 text-xs font-semibold">
                {likesCount} {likesCount === 1 ? "like" : "likes"}
              </p>
              <Form
                methods={commentForm}
                onSubmit={handleSubmitComment}
                className="mx-3 mb-2.5 flex items-center gap-2"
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
