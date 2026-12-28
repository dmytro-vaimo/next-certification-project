const Hero = ({ title, subtitle }: { title: string; subtitle: string }) => {
    return (
        <section
            className="h-[400px]"
            style={{
                background:
                    "url('https://images.unsplash.com/photo-1542401886-65d6c61db217?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D') no-repeat center center",
                backgroundSize: "cover",
            }}
        >
            <h1>{title}</h1>
            <p>{subtitle}</p>
        </section>
    );
};

export default Hero;
