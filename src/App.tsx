import { useState } from "react";
import {
  useGetPostsQuery,
  useCreatePostMutation,
  useUpdatePostMutation,
  useDeletePostMutation,
  type Post,
} from "./postsApi";

function App() {
  const { data: posts, isLoading, isError, isFetching } = useGetPostsQuery();
  const [createPost, { isLoading: isCreating }] = useCreatePostMutation();
  const [updatePost, { isLoading: isUpdating }] = useUpdatePostMutation();
  const [deletePost] = useDeletePostMutation();

  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [editingPost, setEditingPost] = useState<Post | null>(null);

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;
    
    if (editingPost) {
      await updatePost({ id: editingPost.id, title, body });
      setEditingPost(null);
    } else {
      await createPost({ title, body, userId: 1 });
    }

    setTitle("");
    setBody("");
  };

  const handleEditClick = (post: Post) => {
    setEditingPost(post);
    setTitle(post.title);
    setBody(post.body);
  };

  const handleChancelEdit = () => {
    setEditingPost(null);
    setTitle("");
    setBody("");
  }
  
  return(
    <div style={{ maxWidth: '760px', margin: '40px auto', padding: '0 16px', fontFamily: 'sans-serif' }}>
      <h1>RTK Query + MySQL Posts</h1>
      <p style={{ color: '#555' }}>
        Real MySQL verilənlər bazası ilə işləyən GRUD tədbiqi (səhifəni yeniləsən belə məlumatlar qalır)
        </p>  
        {/* Form */}
        <form
          onSubmit={handleSubmit}
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            padding: '16px',
            border: '1px solid #ddd',
            borderRadius: '8px',
            marginBottom: '24px',
          }}
          >
            <h3>{editingPost ? `Postu Redaktə Et (#${editingPost.id})` : "Yeni Post əlavə Et"}</h3>

            <input
               type="text"
               placeholder="Post başlığı..."
               value={title}
               onChange={(e) => setTitle(e.target.value)}
               style={{ padding: '10px', fontSize: '15px', borderRadius: '6px', border: '1px solid #ccc' }}
              />

              <textarea
                 placeholder="Post mətni..."
                 rows={3}
                 value={body}
                 onChange={(e) => setBody(e.target.value)}
                 style={{ padding: '10px', fontSize: '15px', borderRadius: '6px', border: '1px solid #ccc' }}
                 />

                 <div style={{ display: 'flex', gap: '10px' }}>
                  <button
                     type="submit"
                     disabled={isCreating || isUpdating}
                     style={{
                       padding: '10px 18px',
                       backgroundColor: editingPost ? '#d97706' : '#2563eb',
                       color: '#777',
                       border: 'none',
                       borderRadius: '6px',
                       cursor: 'pointer',
                     }}
                     >
                       {editingPost
                         ? isUpdating
                           ? 'Yenilenir...'
                           : 'Yadda Saxla'
                          : isCreating
                          ? 'Əlavə olunur...'
                          : 'Əlavə Et'}
                     </button>

                     {editingPost && (
                      <button
                        type="button"
                        onClick={handleChancelEdit}
                        style={{
                          padding: '10px 16px',
                          backgroundColor: '#6b7280',
                          color: '#fff',
                          border: 'none',
                          borderRadius: '6px',
                          cursor: 'pointer',
                        }}
                        >
                          Ləğv et
                         </button> 
                     )}
                 </div>
          </form>

          {/* Status və Post Siyahısı */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <h2>Postlar ({posts?.length || 0})</h2>
            {isFetching && <span style={{ color: '#2563eb', fontSize: '14px' }}>MySQL-dən yenilənir...</span>}
          </div>

          {isLoading && <p>Yüklənir...</p>}
          {isError && (
            <p style={{ color: 'red' }}>
              Backend serverə qoşulmaq mümkün olmadı! `server` qovluğunda `npm run dev` işlədiyinə əmin ol.
            </p>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {posts?.map((post) => (
              <div
                key={post.id}
                style={{
                  padding: '16px',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  backgroundColor: '#fafafa',
                }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px' }}>
                    <h3 style={{ margin: '0 0 8px 0' }}>
                      #{post.id} - {post.title}
                    </h3>
                    <div style={{ display: 'flex', gap: '8px', flexShrink: 0 }}>
                      <button
                        onClick={() => handleEditClick(post)}
                        style={{
                          padding: '6px 12px',
                          backgroundColor: '#f59e0b',
                          color: '#fff',
                          border: 'none',
                          borderRadius: '4px',
                          cursor: 'pointer',
                        }}
                        >
                          Redaktə
                        </button>
                        <button
                          onClick={() => deletePost(post.id)}
                          style={{
                            padding: '6px 12px',
                            backgroundColor: '#dc2626',
                            color: '#fff',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer',
                          }}
                          >
                            Sil
                          </button>
                    </div>
                  </div>
                   <p style={{ margin: 0, color: '#374151' }}>{post.body}</p>
                </div>
            ))}
          </div>
    </div>
  );
}

export default App;