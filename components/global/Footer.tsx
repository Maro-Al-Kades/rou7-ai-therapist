const Footer = () => {
  return (
    <footer className="border-t py-6 max-w-7xl mx-auto">
      <div className=" flex flex-col items-center gap-4 px-4 md:px-6">
        <p className="text-sm text-muted-foreground text-center">
          جميع الحقوق محفوظة &copy; {new Date().getFullYear()} لصالح{" "}
          <span className="text-primary font-semibold">روح</span> - مساعدك
        </p>
      </div>
    </footer>
  );
};

export default Footer;
