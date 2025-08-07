const Section = ({ children }: { children: React.ReactNode }) => {
    return (
        <section className="h-screen flex flex-col justify-center p-10">
            <div className="w-1/2 flex items-center justify-center">
                <div className="max-w-sm w-full">
                    {children}
                </div>
            </div>
        </section>
    );
};

export default function Overlay() {
    return (
        <Section>
            <h1>TEST</h1>
        </Section>
    );
}