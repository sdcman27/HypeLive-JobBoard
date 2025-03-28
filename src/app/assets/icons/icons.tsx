import Image from "next/image"
import Twitter from "@/app/assets/svg/twitter.svg"
import Instagram from "@/app/assets/svg/instagram.svg"
import LinkedIn from "@/app/assets/svg/linkedin.svg"
import Spotify from "@/app/assets/svg/spotify.svg"


export const TwitterIcon = () =>{
    return(
        <Image src={Twitter} alt="twitter" width={54} height={54} priority /> 
    )
}
export const InstagramIcon = () =>{
    return(
        <Image src={Instagram} alt="instagram" width={50} height={50} priority /> 
    )
}
export const LinkedInIcon = () =>{
    return(
        <Image src={LinkedIn} alt="instagram" width={50} height={50} priority /> 
    )
}
export const SpotifyIcon = () =>{
    return(
        <Image src={Spotify} alt="instagram" width={50} height={50} priority /> 
    )
}