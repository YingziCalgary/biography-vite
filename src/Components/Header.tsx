
interface HeaderProps {
    welcomeMsg: string,
    alt?: string,
    width: string | number,
    height: string | number,
    image?: string
};

const Header = ({
    welcomeMsg,
    image,
    alt,
    width,
    height,
}: HeaderProps) => {
    return (
        <header className="header-container">
            <figure>
                <h1>{welcomeMsg}</h1>
                <a href={image}>
                    <img
                        src={image}
                        alt={alt}
                        width={width}
                        height={height}
                    />
                    <figcaption>My Photo</figcaption>
                </a>
            </figure>
        </header>
    );
};

export default Header;
