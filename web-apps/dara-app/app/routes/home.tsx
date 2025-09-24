import type { Route } from "./+types/home";
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "~/components/ui/dropdown-menu";
import { Button } from "~/components/ui/button";
import { ChevronDown, Plus, QrCode, User } from "lucide-react";
import { Input } from "~/components/ui/input";
import React from "react";

export function meta({}: Route.MetaArgs) {
    return [
        {title: "Dara Game - App"},
        {name: "description", content: "Welcome to Dara Game!"},
    ];
}

export default function Home() {
    return <div
        className="min-h-screen bg-gradient-to-b from-purple-600 via-purple-500 to-blue-500 flex flex-col relative overflow-hidden">
        {/* Top Navigation */}
        <div className="flex justify-between items-center p-4 sm:p-6 relative z-10">
            {/* Language Selector */}
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button
                        variant="ghost"
                        size="sm"
                        className="text-white/90 hover:text-white hover:bg-white/10 border border-white/30 rounded-full px-3 py-2 sm:px-4 backdrop-blur-sm text-sm sm:text-base"
                    >
                        🌐 locale
                        <ChevronDown className="w-3 h-3 ml-1"/>
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="bg-white/95 backdrop-blur-sm border-white/30">
                    {/*{availableLocales.map((localeKey) => (*/}
                    {/*    <DropdownMenuItem*/}
                    {/*        key={localeKey}*/}
                    {/*        // onClick={() => setLocale(localeKey)}*/}
                    {/*        className="cursor-pointer hover:bg-gray-100/50"*/}
                    {/*    >*/}
                    {/*        {localeNames[localeKey]}*/}
                    {/*    </DropdownMenuItem>*/}
                    {/*))}*/}
                </DropdownMenuContent>
            </DropdownMenu>

            {/* Action Buttons */}
            <div className="flex gap-2">
                {/* QR Test Button */}
                <Button
                    // onClick={() => setCurrentScreen('qr-test')}
                    variant="ghost"
                    size="sm"
                    className="text-white/90 hover:text-white hover:bg-white/10 border border-white/30 rounded-full px-3 py-2 sm:px-4 backdrop-blur-sm text-sm sm:text-base"
                >
                    <QrCode className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2"/>
                    <span className="hidden sm:inline">QR Test</span>
                    <span className="sm:hidden">QR</span>
                </Button>

                {/* Create Quiz Button */}
                <Button
                    // onClick={() => handleRoleSelect('teacher')}
                    variant="ghost"
                    size="sm"
                    className="text-white/90 hover:text-white hover:bg-white/10 border border-white/30 rounded-full px-3 py-2 sm:px-4 backdrop-blur-sm text-sm sm:text-base"
                >
                    <Plus className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2"/>
                    <span className="hidden sm:inline">
                        {/*{t.home.createQuiz}*/}
                        createQuiz
                    </span>
                    <span className="sm:hidden">Quiz</span>
                </Button>
            </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6 text-center text-white">
            {/* DARA Logo */}
            <div className="mb-8 sm:mb-12 relative">
                {/* Main logo */}
                <div className="w-24 h-24 sm:w-32 sm:h-32 mx-auto mb-1 relative">
                    <img
                        src={"/logo.png"}
                        alt="DARA Logo"
                        className="w-full h-full object-contain drop-shadow-2xl"
                    />
                </div>

                {/* Decorative elements - only on larger screens */}
                <div className="hidden sm:block absolute top-4 -right-6 w-6 h-6">
                    <div className="w-full h-full bg-white/20 rounded-full animate-pulse"></div>
                </div>
                <div className="hidden sm:block absolute -bottom-2 -left-4 w-4 h-4">
                    <div className="w-full h-full bg-white/15 rounded-full animate-pulse delay-1000"></div>
                </div>
            </div>

            {/* Title and Description */}
            <div className="max-w-xs sm:max-w-md mx-auto mb-12 sm:mb-16">
                <h1 className="text-xl sm:text-2xl lg:text-3xl font-semibold mb-3 sm:mb-4 text-white leading-tight">
                    Dara Game - leader of the AI era
                </h1>
                <p className="text-sm sm:text-base text-white/80 mb-6 sm:mb-8 leading-relaxed">
                    AI literacy and career guidance platform for schools
                </p>
            </div>
        </div>

        {/* Bottom Action Section */}
        <div className="p-4 sm:p-6 space-y-3 sm:space-y-4 relative z-10 pb-safe">
            {/* Game Code Input */}
            <div className="relative">
                <Input
                    // value={gameCodeInput}
                    // onChange={(e) => handleGameCodeChange(e.target.value)}
                    placeholder={
                        "Enter Game PIN"
                    }
                    className="w-full h-12 sm:h-14 text-center text-base sm:text-lg font-medium bg-white/10 border-2 border-white/30 text-white/100 placeholder:text-white/70 rounded-xl sm:rounded-2xl backdrop-blur-sm focus:border-white/50 focus:bg-white/20 transition-all"
                    maxLength={6}
                    inputMode="numeric"
                    pattern="[0-9]*"
                    autoComplete="off"
                />
            </div>

            {/* Join Game Button */}
            <Button
                // onClick={gameCodeInput.length === 6 ? handleGameCodeSubmit : undefined}
                // disabled={gameCodeInput.length !== 6}
                className={`
              w-full h-12 sm:h-14 rounded-xl sm:rounded-2xl text-base sm:text-lg font-medium shadow-xl transition-all
              ${
                    // gameCodeInput.length === 6
                    1
                        ? "bg-green-500 text-white hover:bg-green-600 active:bg-green-700"
                        : "bg-gray-400 text-gray-600 cursor-not-allowed"
                }
            `}
            >

            </Button>

            {/* Dara ID Info */}
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 max-w-md mx-auto">
                <p className="text-white/90 text-sm mb-2">
                    <strong>Играй с Dara ID</strong>
                </p>
                <p className="text-white/70 text-xs">
                    Пройди регистрацию, получи уникальный ID и начни зарабатывать Dara Coins за активность
                </p>
            </div>

            {/* Dara ID Actions */}
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <Button
                    // onClick={() => setCurrentScreen('dara-id-login')}
                    className="flex-1 h-12 bg-blue-500/20 hover:bg-blue-500/30 text-white border border-blue-400/30 rounded-xl font-medium transition-all"
                >
                    <User className="w-4 h-4 mr-2"/>
                    Войти с Dara ID
                </Button>
                <Button
                    // onClick={() => setCurrentScreen('dara-id-registration')}
                    className="flex-1 h-12 bg-purple-500/20 hover:bg-purple-500/30 text-white border border-purple-400/30 rounded-xl font-medium transition-all"
                >
                    <User className="w-4 h-4 mr-2"/>
                    Создать Dara ID
                </Button>
            </div>
        </div>

        {/* Background decorative elements - hidden on mobile */}
        <div className="absolute inset-0 pointer-events-none hidden sm:block">
            <svg className="absolute top-1/4 left-1/4 w-3 h-3 text-white/10 animate-pulse" fill="currentColor"
                 viewBox="0 0 24 24">
                <path d="M12 2l2.4 7.2h7.6l-6 4.8 2.4 7.2-6-4.8-6 4.8 2.4-7.2-6-4.8h7.6z"/>
            </svg>
            <svg className="absolute top-1/3 right-1/4 w-4 h-4 text-white/5 animate-pulse"
                 style={{animationDelay: '500ms'}} fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2l2.4 7.2h7.6l-6 4.8 2.4 7.2-6-4.8-6 4.8 2.4-7.2-6-4.8h7.6z"/>
            </svg>
            <svg className="absolute bottom-1/3 left-1/5 w-2.5 h-2.5 text-white/15 animate-pulse"
                 style={{animationDelay: '1000ms'}} fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2l2.4 7.2h7.6l-6 4.8 2.4 7.2-6-4.8-6 4.8 2.4-7.2-6-4.8h7.6z"/>
            </svg>
            <svg className="absolute bottom-1/4 right-1/3 w-3.5 h-3.5 text-white/8 animate-pulse"
                 style={{animationDelay: '1500ms'}} fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2l2.4 7.2h7.6l-6 4.8 2.4 7.2-6-4.8-6 4.8 2.4-7.2-6-4.8h7.6z"/>
            </svg>
        </div>
    </div>
}
