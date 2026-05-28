import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "./firebase";

import Signup from "./Signup";
import Login from "./Login";

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return () => unsubscribe();
  }, []);

  return (
    <BrowserRouter>
      <div>
        <Routes>
          <Route path="/" element={<Signup />} />
          <Route path="/login" element={<Login />} />
        </Routes>

        {/* 🔥 화면 하단 fixed 제거 → 자연스럽게 아래에 위치 */}
        <div style={{ marginTop: "20px", padding: "10px" }}>
          {user ? (
            <div>
              로그인됨: {user.email}
              <button onClick={() => signOut(auth)}>로그아웃</button>
            </div>
          ) : (
            <div>로그인 안됨</div>
          )}
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;