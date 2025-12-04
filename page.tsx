"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Tabs from "../components/Tabs";
import SocialButtons from "../components/SocialButtons";

const TABS = ["Email", "Phone"];

export default function SignupPage() {
  const [tab, setTab] = useState("Email");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [remember, setRemember] = useState(false);
  const router = useRouter();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    router.push("/verify-otp");
  }

  return (
    <div className="w-full h-full min-h-[620px] max-w-xl lg:w-full flex flex-col px-0 lg:px-0">
      <div className="mb-4">
        <Link
          href="/"
          className="inline-flex items-center text-xl font-light text-[#202020]"
        >
          <span className="mr-2">&#8592;</span>
        </Link>
      </div>

      <h1 className="text-3xl font-bold text-[#202020] mb-2">Signup</h1>
      <p className="text-base text-[#202020] mb-6">
        A few quick steps to create your profile
      </p>

      <Tabs tabs={TABS} active={tab} onChange={setTab} />

      <form
        onSubmit={handleSubmit}
        autoComplete="off"
        className="flex flex-col"
      >
        <div className="grow">
          {tab === "Email" ? (
            <>
              <label className="block mb-2 text-[#202020] font-medium">
                Email
              </label>
              <input
                type="email"
                className="w-full mb-4 px-4 py-3 rounded-full border border-[#eee] bg-white text-[#202020] placeholder-[#bdbdbd] focus:outline-none focus:ring-2 focus:ring-[#FF0854]"
                placeholder="Danny@gmail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <label className="block mb-2 text-[#202020] font-medium">
                Enter Password
              </label>
              <input
                type="password"
                className="w-full mb-4 px-4 py-3 rounded-full border border-[#eee] bg-white text-[#202020] placeholder-[#bdbdbd] focus:outline-none focus:ring-2 focus:ring-[#FF0854]"
                placeholder="******"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <label className="block mb-2 text-[#202020] font-medium">
                Confirm Password
              </label>
              <input
                type="password"
                className="w-full mb-4 px-4 py-3 rounded-full border border-[#eee] bg-white text-[#202020] placeholder-[#bdbdbd] focus:outline-none focus:ring-2 focus:ring-[#FF0854]"
                placeholder="******"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                required
              />
            </>
          ) : (
            <>
              <label className="block mb-2 text-[#202020] font-medium">
                Phone
              </label>
              <input
                type="tel"
                className="w-full mb-4 px-4 py-3 rounded-full border border-[#eee] bg-white text-[#202020] placeholder-[#bdbdbd] focus:outline-none focus:ring-2 focus:ring-[#FF0854]"
                placeholder="987654321"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </>
          )}
        </div>

        <div className="flex items-center mb-4 mt-2">
          <input
            type="checkbox"
            id="remember"
            checked={remember}
            onChange={(e) => setRemember(e.target.checked)}
            className="mr-2 w-4 h-4 rounded border border-[#eee]"
          />
          <label htmlFor="remember" className="text-[#202020] text-sm">
            Remember me
          </label>
        </div>

        <button
          type="submit"
          className="w-full py-3 rounded-full bg-[#FF0854] text-white font-bold text-lg mb-4 hover:bg-[#e0074c]"
        >
          Signup
        </button>

        <SocialButtons />

        <div className="lg:hidden text-center text-[#202020] text-sm mt-6">
          Already have an account.{" "}
          <Link href="/login" className="text-[#FF0854] font-semibold">
            Signin
          </Link>
        </div>
      </form>

      <div className="mt-auto text-center text-[#202020] text-sm hidden lg:block">
        Already have an account.{" "}
        <Link href="/login" className="text-[#FF0854] font-semibold">
          Signin
        </Link>
      </div>
    </div>
  );
}
