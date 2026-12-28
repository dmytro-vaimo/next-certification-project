const Footer = () => {
    const year = new Date().getFullYear();

    return (
        <footer>
            <p>&copy; {year} Dmytro Sereda Next.js Certification</p>
        </footer>
    );
};

export default Footer;
