const NotePreviewPage = async ({ params }: PageProps<'/notes/[id]'>) => {
  const { id } = await params;

  return <p>Modal: note {id}</p>;
};

export default NotePreviewPage;
