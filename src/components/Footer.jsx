import { motion } from "motion/react";
import { useTheme } from "../context/contexts";
import { allIcons } from "../assets/assets";
import { CONTACT, SOCIAL_LINKS } from "../config";

const item = {
  hidden: {
    y: 100,
  },
  visible: {
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

const Footer = () => {
  const { darkMode } = useTheme();

  return (
    <motion.footer
      variants={item}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <div className="footer-div">
        <div>
          <img
            className="logo"
            src={darkMode ? allIcons.logoDark : allIcons.logoLight}
            alt="STRIDE"
          />
          <p className="description-f">Premium footwear for every occasion</p>
          <div className="payment">
            <h4>Payment Methods</h4>
            <div className="methods">
              <span className="method-tooltip" data-tooltip="Mastercard">
                <img
                  src={
                    darkMode
                      ? allIcons.mastercardWhite
                      : allIcons.mastercardBlack
                  }
                  alt="mastercard"
                />
                <span className="method-name">Mastercard</span>
              </span>
              <span className="method-tooltip" data-tooltip="Visa">
                <img
                  src={darkMode ? allIcons.visaWhite : allIcons.visaBlack}
                  alt="visa"
                />
                <span className="method-name">Visa</span>
              </span>
              <span className="method-tooltip" data-tooltip="American Express">
                <img
                  src={darkMode ? allIcons.amexWhite : allIcons.amexBlack}
                  alt="american express"
                />
                <span className="method-name">American Express</span>
              </span>
              <span className="method-tooltip" data-tooltip="Union Pay">
                <img
                  src={darkMode ? allIcons.unionxWhite : allIcons.unionBlack}
                  alt="union pay"
                />
                <span className="method-name">Union Pay</span>
              </span>
            </div>
          </div>
        </div>
        <div>
          <div className="footer-links">
            <h4>Shop</h4>
            <a href="#featured">Featured</a>
            <a href="#shop">Collection</a>
            <a href="#gallery">Gallery</a>
          </div>
          <div className="footer-links">
            <h4>Contact</h4>
            {CONTACT.phones.map((phone) => (
              <a key={phone.href} href={`tel:${phone.href}`}>
                <img
                  src={
                    darkMode ? allIcons.phoneIconWhite : allIcons.phoneIconBlack
                  }
                  alt=""
                />
                {phone.display}
              </a>
            ))}
            <a href={`mailto:${CONTACT.email}`}>
              <img
                src={darkMode ? allIcons.atIconWhite : allIcons.atIconBlack}
                alt=""
              />
              {CONTACT.email}
            </a>
          </div>
          <div className="footer-links">
            <h4>Follow Us</h4>
            <a
              href={SOCIAL_LINKS.facebook}
              aria-label="STRIDE on Facebook"
              rel="noopener noreferrer"
            >
              <img
                src={darkMode ? allIcons.facebookWhite : allIcons.facebookBlack}
                alt=""
              />
              Facebook
            </a>
            <a
              href={SOCIAL_LINKS.instagram}
              aria-label="STRIDE on Instagram"
              rel="noopener noreferrer"
            >
              <img
                src={
                  darkMode
                    ? allIcons.instagramIconWhite
                    : allIcons.instagramIconBlack
                }
                alt=""
              />
              Instagram
            </a>
            <a
              href={SOCIAL_LINKS.x}
              aria-label="STRIDE on X"
              rel="noopener noreferrer"
            >
              <img
                src={darkMode ? allIcons.twitterWhite : allIcons.twitterBlack}
                alt=""
              />
              X
            </a>
            <a
              href={SOCIAL_LINKS.tiktok}
              aria-label="STRIDE on TikTok"
              rel="noopener noreferrer"
            >
              <img
                src={darkMode ? allIcons.tiktokWhite : allIcons.tiktokBlack}
                alt=""
              />
              TikTok
            </a>
          </div>
        </div>
      </div>

      <hr />

      <div className="footer-div2">
        <p>© {new Date().getFullYear()} STRIDE. All rights reserved.</p>
        <p>Demo store. Not affiliated with any brand shown.</p>
      </div>
    </motion.footer>
  );
};

export default Footer;
