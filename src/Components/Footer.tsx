
interface FooterProps {
    alt?: string,
    width?: string | number,
    height?: string | number,
    image?: string, 
    year: string | number,
    email: string
};

const Footer = ({
    image,
    alt,
    width,
    height,
    year,
    email
}: FooterProps) => {
    return (
        <footer className = "footer-container">
            <img src = {image} alt = {alt} width={width} height={height}/>
            <div className = "correspondance">
                <span>Copyright &copy; {year}</span>
                <address>
                    <a href = "mailto: yingzi1.calgary@gmail.com">{email}</a>
                </address>
            </div>
        </footer>
    )
}

export default Footer