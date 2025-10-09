import { useEffect } from "react";
import "./TheHeader.css";

function TheHeader({ headerLinks }) {
  console.log("hello from before child useEffect");
  useEffect(() => {
    console.log("hello from child useEffect");
    return function () {
      console.log("hello from child useEffect after unmount");
    };
  });

  console.log("hello from after child useEffect");
  return (
    <header>
      <nav>
        <ul>
          {headerLinks.map(({ title, path }) => {
            return (
              <li key={path}>
                <a href={path}>{title}</a>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}

export default TheHeader;
