// "use client"
// import { useState } from 'react';
// import Link from 'next/link';
// import Image from 'next/image';
// const iconMenu = '/assets/icons/icon-menu.svg';
// const iconClose = '/assets/icons/icon-close.svg';


// export default function Header() {
//   const [isNavOpen, setIsNavOpen] = useState(false);
//   const [navIcon, setNavIcon] = useState(iconMenu);
//   const [isStatusOpen, setIsStatusOpen] = useState(false);

//   const message = 'available';
//   const availabilityStatuses = {
//     available: {
//       status: 'Available',
//       message: 'Ready to begin immediately. Contact me now to get started!',
//     },
//     busy: {
//       status: 'Busy',
//       message:
//         'Currently on a project, available after completion. Contact me to discuss starting afterward.',
//     },
//     vacation: {
//       status: 'Vacation',
//       message: `Will start upon return from vacation. Reach out, and we'll plan once I'm back!`,
//     },
//   };

//   const toggleNav = () => {
//     setIsNavOpen(!isNavOpen);

//     isNavOpen ? setNavIcon(iconMenu) : setNavIcon(iconClose);
//   };

//   const toggleStatus = () => {
//     setIsStatusOpen(!isStatusOpen);
//   };

//   return (
//     <nav className="nav">
//       <div className="container nav__container">
//         <button
//           className="nav__toggle"
//           aria-controls="primary-nav"
//           aria-expanded={isNavOpen}
//           onClick={toggleNav}
//         >

//           <Image
//           src={navIcon}
//           height={32}
//           width={32}
//           />
//         </button>

//         <ul className="nav__list" id="primary-nav" aria-expanded={isNavOpen}>
//           <li className="nav__list-item">
//             <Link href={`/`} onClick={toggleNav}>
//               Home
//             </Link>
//           </li>
//           <li className="nav__list-item">
//             <Link href={`/about`} onClick={toggleNav}>
//               About
//             </Link>
//           </li>
//           <li className="nav__list-item">
//             <Link href={`/portfolio`} onClick={toggleNav}>
//               Portfolio
//             </Link>
//           </li>
//           <li className="nav__list-item">
//             <Link href={`/contact`} onClick={toggleNav}>
//               Contact
//             </Link>
//           </li>
//         </ul>

//         <div className="nav__availability-status">
//           <div
//             className="nav__availability-status--toggle"
//             aria-controls="availability-status-message"
//             aria-expanded={isStatusOpen}
//             onClick={toggleStatus}
//           >
//             <p className="body-s">Current Status:</p>
//             <p
//               className={
//                 'body-m color--' +
//                 availabilityStatuses[message].status.toLowerCase() +
//                 ' font-weight--medium'
//               }
//             >
//               {availabilityStatuses[message].status}
//             </p>
//           </div>

//           <div
//             className="nav__availability-status--message"
//             id="availability-status-message"
//             aria-expanded={isStatusOpen}
//           >
//             <p className="nav__availability-status__title">
//               Project Availability Status
//             </p>

//             <p
//               className={
//                 'body-s color--' +
//                 availabilityStatuses[message].status.toLowerCase()
//               }
//             >
//               {availabilityStatuses[message].message}
//             </p>
//           </div>
//         </div>
//       </div>
//     </nav>
//   );
// }

"use client"
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
const iconMenu = '/assets/icons/icon-menu.svg';
const iconClose = '/assets/icons/icon-close.svg';

export default function Header() {
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [navIcon, setNavIcon] = useState(iconMenu);
  const [isStatusOpen, setIsStatusOpen] = useState(false);

  const message = 'available';
  const availabilityStatuses = {
    available: {
      status: 'Available',
      message: 'Ready to begin immediately. Contact me now to get started!',
    },
    busy: {
      status: 'Busy',
      message:
        'Currently on a project, available after completion. Contact me to discuss starting afterward.',
    },
    vacation: {
      status: 'Vacation',
      message: `Will start upon return from vacation. Reach out, and we'll plan once I'm back!`,
    },
  };

  const toggleNav = () => {
    setIsNavOpen(!isNavOpen);
    isNavOpen ? setNavIcon(iconMenu) : setNavIcon(iconClose);
  };

  const toggleStatus = () => {
    setIsStatusOpen(!isStatusOpen);
  };

  return (
    <nav className="nav">
      <div className="container nav__container">
        <button
          type="button"
          className="nav__toggle"
          aria-controls="primary-nav"
          aria-expanded={isNavOpen}
          onClick={toggleNav}
        >
          <Image
            src={navIcon}
            alt={isNavOpen ? 'Close menu' : 'Open menu'}
            height={32}
            width={32}
          />
        </button>

        {/* Replaced aria-expanded with data-expanded */}
        <ul className="nav__list" id="primary-nav" data-expanded={isNavOpen}>
          <li className="nav__list-item">
            <Link href={`/`} onClick={toggleNav}>
              Home
            </Link>
          </li>
          <li className="nav__list-item">
            <Link href={`/about`} onClick={toggleNav}>
              About
            </Link>
          </li>
          <li className="nav__list-item">
            <Link href={`/portfolio`} onClick={toggleNav}>
              Portfolio
            </Link>
          </li>
          <li className="nav__list-item">
            <Link href={`/contact`} onClick={toggleNav}>
              Contact
            </Link>
          </li>
        </ul>

        <div className="nav__availability-status">
          {/* Changed <div> to <button> */}
          <button
            type="button"
            className="nav__availability-status--toggle"
            aria-controls="availability-status-message"
            aria-expanded={isStatusOpen}
            onClick={toggleStatus}
          >
            <span className="body-s">Current Status:</span>
            <span
              className={
                'body-m color--' +
                availabilityStatuses[message].status.toLowerCase() +
                ' font-weight--medium'
              }
            >
              {availabilityStatuses[message].status}
            </span>
          </button>

          {/* Replaced aria-expanded with data-expanded and aria-hidden */}
          <div
            className="nav__availability-status--message"
            id="availability-status-message"
            data-expanded={isStatusOpen}
            aria-hidden={!isStatusOpen}
          >
            <p className="nav__availability-status__title">
              Project Availability Status
            </p>

            <p
              className={
                'body-s color--' +
                availabilityStatuses[message].status.toLowerCase()
              }
            >
              {availabilityStatuses[message].message}
            </p>
          </div>
        </div>
      </div>
    </nav>
  );
}
