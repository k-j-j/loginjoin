import { useState } from "react";
import {
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
} from "firebase/auth";

import { auth } from "./firebase";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // 로그인
  const handleLogin = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);

      alert("로그인 성공!");
    } catch (error) {
      alert(error.message);
    }
  };

  // 🔥 비밀번호 재설정
  const handleResetPassword = async () => {
    if (!email) {
      alert("이메일 입력하세요");
      return;
    }

    try {
      await sendPasswordResetEmail(auth, email);

      alert("비밀번호 재설정 이메일 발송!");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div>
      <h2>로그인</h2>

      <input
        type="email"
        placeholder="이메일"
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="비밀번호"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={handleLogin}>로그인</button>

      {/* 🔥 비밀번호 찾기 */}
      <button onClick={handleResetPassword}>
        비밀번호 찾기
      </button>
    </div>
  );
}