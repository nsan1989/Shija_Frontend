import { Image } from "react-bootstrap";

export default function ImageComponent({ image, alt, style }) {
    return (
        <Image 
            src={image} 
            alt={alt} 
            style={style} 
            fluid 
        />
    )
}