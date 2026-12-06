const NotesByTagPage = async ({ params }: PageProps<'/notes/filter/[...slug]'>) => {
  const { slug } = await params;

  return <p>Tag: {slug.join('/')}</p>;
};

export default NotesByTagPage;
