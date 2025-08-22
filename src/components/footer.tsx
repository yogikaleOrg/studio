export const Footer = () => {
  return (
    <footer className="bg-card shadow-inner py-4 mt-8">
      <div className="container mx-auto px-4 text-center text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} EventFlow. All rights reserved.</p>
      </div>
    </footer>
  );
};
