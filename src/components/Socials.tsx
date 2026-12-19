import Link from 'next/link'

import { FaGithub, FaLinkedin, FaWhatsapp, FaInstagram } from 'react-icons/fa'
import { SiGmail } from "react-icons/si"

const socials = [
    {icon: <FaGithub />, path: 'https://github.com/oliverokeyo', label: 'GitHub'},
    {icon: <FaLinkedin />, path: 'https://www.linkedin.com/in/oliver-okeyo', label: 'LinkedIn'},
    {icon: <FaWhatsapp />, path: 'https://wa.me/254740311228', label: 'WhatsApp'},
    {icon: <FaInstagram />, path: 'https://www.instagram.com/the_oliver.se', label: 'Instagram'},
    {icon: <SiGmail />, path: 'mailto:oliverokeyo21@gmail.com', label: 'Email'},
]

type SocialsProps = {
    containerStyles: string
    iconStyles: string
}

const Socials = ({ containerStyles, iconStyles }: SocialsProps) => {
  return (
    <div className={containerStyles}>
        {socials.map((item) => {
            // Web links open in a new tab; mailto: links should not
            const isWebLink = item.path.startsWith('http')
            return (
                <Link
                    key={item.path}
                    href={item.path}
                    className={iconStyles}
                    aria-label={item.label}
                    {...(isWebLink && { target: '_blank', rel: 'noopener noreferrer' })}
                >
                    {item.icon}
                </Link>
            )
        })}
    </div>
  )
}

export default Socials