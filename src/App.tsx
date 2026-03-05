/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle2, 
  XCircle, 
  RotateCcw, 
  ArrowRight, 
  Trophy, 
  HelpCircle,
  Calculator,
  Waves,
  Bike,
  TrainFront,
  Dog
} from 'lucide-react';

// --- Types ---

interface Task {
  id: string;
  number: string;
  text: string;
  illustration?: string;
  customIllustration?: React.ReactNode;
  answer: string; // Can be "40" or "31/36"
  hint: string;
  icon: React.ReactNode;
}

// --- Custom Illustrations ---

const PoolSchematic = () => (
  <svg viewBox="0 0 800 400" className="w-full h-full bg-blue-50">
    {/* Pool body */}
    <rect x="100" y="150" width="600" height="200" fill="#e0f2fe" stroke="#0369a1" strokeWidth="4" />
    
    {/* Water lines */}
    <path d="M100 250 Q 250 240, 400 250 T 700 250" fill="none" stroke="#0ea5e9" strokeWidth="2" opacity="0.3" />
    <path d="M100 300 Q 250 290, 400 300 T 700 300" fill="none" stroke="#0ea5e9" strokeWidth="2" opacity="0.3" />
    
    {/* Pipe 1 */}
    <g transform="translate(150, 50)">
      <rect x="0" y="0" width="40" height="100" fill="#94a3b8" />
      <rect x="-5" y="90" width="50" height="10" fill="#64748b" />
      <path d="M20 100 L 20 150" stroke="#38bdf8" strokeWidth="8" strokeDasharray="10 5" />
      <text x="50" y="40" className="text-[14px] font-bold fill-slate-600">Труба 1 (9ч)</text>
    </g>
    
    {/* Pipe 2 */}
    <g transform="translate(610, 50)">
      <rect x="0" y="0" width="40" height="100" fill="#94a3b8" />
      <rect x="-5" y="90" width="50" height="10" fill="#64748b" />
      <path d="M20 100 L 20 150" stroke="#38bdf8" strokeWidth="8" strokeDasharray="10 5" />
      <text x="-120" y="40" className="text-[14px] font-bold fill-slate-600 text-right" textAnchor="end">Труба 2 (12ч)</text>
    </g>
    
    <text x="400" y="380" textAnchor="middle" className="text-[18px] font-bold fill-blue-800">БАССЕЙН</text>
  </svg>
);

const CyclistSchematic = () => (
  <svg viewBox="0 0 800 400" className="w-full h-full bg-orange-50">
    {/* Road */}
    <line x1="100" y1="300" x2="700" y2="300" stroke="#94a3b8" strokeWidth="4" strokeDasharray="10 5" />
    
    {/* Cyclist 1 (Left) */}
    <g transform="translate(150, 240)">
      <circle cx="20" cy="40" r="15" fill="none" stroke="#f97316" strokeWidth="3" />
      <circle cx="60" cy="40" r="15" fill="none" stroke="#f97316" strokeWidth="3" />
      <path d="M20 40 L 40 10 L 60 40" fill="none" stroke="#f97316" strokeWidth="3" />
      <circle cx="40" cy="0" r="5" fill="#f97316" />
      {/* Arrow */}
      <path d="M80 20 L 140 20" stroke="#f97316" strokeWidth="4" markerEnd="url(#arrowhead)" />
      <text x="0" y="-20" className="text-[14px] font-bold fill-orange-700">1/5 пути за 1ч</text>
    </g>
    
    {/* Cyclist 2 (Right) */}
    <g transform="translate(590, 240)">
      <circle cx="20" cy="40" r="15" fill="none" stroke="#ea580c" strokeWidth="3" />
      <circle cx="60" cy="40" r="15" fill="none" stroke="#ea580c" strokeWidth="3" />
      <path d="M20 40 L 40 10 L 60 40" fill="none" stroke="#ea580c" strokeWidth="3" />
      <circle cx="40" cy="0" r="5" fill="#ea580c" />
      {/* Arrow pointing left */}
      <path d="M0 20 L -60 20" stroke="#ea580c" strokeWidth="4" markerEnd="url(#arrowhead)" />
      <text x="80" y="-20" className="text-[14px] font-bold fill-orange-800" textAnchor="end">1/4 пути за 1ч</text>
    </g>

    <defs>
      <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
        <polygon points="0 0, 10 3.5, 0 7" fill="currentColor" />
      </marker>
    </defs>
    
    <text x="400" y="360" textAnchor="middle" className="text-[16px] font-medium fill-slate-500 italic">Движение навстречу друг другу</text>
  </svg>
);

const TrainSchematic = () => (
  <svg viewBox="0 0 800 400" className="w-full h-full bg-slate-50">
    {/* Rails */}
    <line x1="50" y1="200" x2="750" y2="200" stroke="#94a3b8" strokeWidth="2" />
    <line x1="50" y1="300" x2="750" y2="300" stroke="#94a3b8" strokeWidth="2" />
    {/* Sleepers */}
    {Array.from({ length: 15 }).map((_, i) => (
      <React.Fragment key={i}>
        <line x1={80 + i * 45} y1="190" x2={80 + i * 45} y2="210" stroke="#94a3b8" strokeWidth="2" />
        <line x1={80 + i * 45} y1="290" x2={80 + i * 45} y2="310" stroke="#94a3b8" strokeWidth="2" />
      </React.Fragment>
    ))}

    {/* Stations */}
    <g transform="translate(80, 250)">
      <rect x="-40" y="-120" width="80" height="60" fill="#cbd5e1" stroke="#475569" strokeWidth="2" />
      <text x="0" y="-130" textAnchor="middle" className="text-[14px] font-bold fill-slate-700">Вешенки</text>
    </g>
    <g transform="translate(720, 250)">
      <rect x="-40" y="-120" width="80" height="60" fill="#cbd5e1" stroke="#475569" strokeWidth="2" />
      <text x="0" y="-130" textAnchor="middle" className="text-[14px] font-bold fill-slate-700">Солнечное</text>
    </g>

    {/* Fast Train (Top) */}
    <g transform="translate(150, 160)">
      <rect x="0" y="0" width="100" height="30" rx="5" fill="#ef4444" />
      <rect x="10" y="5" width="20" height="10" fill="white" opacity="0.5" />
      <rect x="40" y="5" width="20" height="10" fill="white" opacity="0.5" />
      <path d="M110 15 L 180 15" stroke="#ef4444" strokeWidth="4" markerEnd="url(#arrowhead-red)" />
      <text x="0" y="-10" className="text-[12px] font-bold fill-red-700">Скорый: 12:00 → 16:00 (70 км/ч)</text>
    </g>

    {/* Freight Train (Bottom) */}
    <g transform="translate(150, 260)">
      <rect x="0" y="0" width="40" height="30" rx="2" fill="#475569" />
      <rect x="45" y="0" width="40" height="30" rx="2" fill="#475569" />
      <rect x="90" y="0" width="40" height="30" rx="2" fill="#475569" />
      <path d="M140 15 L 250 15" stroke="#475569" strokeWidth="4" markerEnd="url(#arrowhead-gray)" />
      <text x="0" y="-10" className="text-[12px] font-bold fill-slate-700">Товарный: 09:00 → 16:00 (v = ?)</text>
    </g>

    <defs>
      <marker id="arrowhead-red" markerWidth="10" markerHeight="7" refX="0" refY="3.5" orient="auto">
        <polygon points="0 0, 10 3.5, 0 7" fill="#ef4444" />
      </marker>
      <marker id="arrowhead-gray" markerWidth="10" markerHeight="7" refX="0" refY="3.5" orient="auto">
        <polygon points="0 0, 10 3.5, 0 7" fill="#475569" />
      </marker>
    </defs>
  </svg>
);

const DogFoxSchematic = () => (
  <svg viewBox="0 0 800 400" className="w-full h-full bg-emerald-50">
    {/* Ground */}
    <line x1="50" y1="320" x2="750" y2="320" stroke="#059669" strokeWidth="4" />
    
    {/* Dog (Left) */}
    <g transform="translate(150, 260)">
      {/* Simple Dog Shape */}
      <rect x="0" y="20" width="60" height="30" rx="5" fill="#92400e" />
      <rect x="45" y="5" width="20" height="25" rx="2" fill="#92400e" />
      <circle cx="58" cy="12" r="2" fill="black" />
      <rect x="5" y="50" width="10" height="15" fill="#92400e" />
      <rect x="45" y="50" width="10" height="15" fill="#92400e" />
      {/* Speed Arrow */}
      <path d="M70 35 L 150 35" stroke="#92400e" strokeWidth="4" markerEnd="url(#arrowhead-dog)" />
      <text x="0" y="-10" className="text-[14px] font-bold fill-amber-900">Собака: 800 м/мин</text>
    </g>
    
    {/* Fox (Right) */}
    <g transform="translate(500, 260)">
      {/* Simple Fox Shape */}
      <rect x="0" y="25" width="50" height="25" rx="5" fill="#ea580c" />
      <rect x="40" y="15" width="20" height="20" rx="2" fill="#ea580c" />
      <circle cx="52" cy="22" r="2" fill="black" />
      <rect x="5" y="50" width="8" height="12" fill="#ea580c" />
      <rect x="37" y="50" width="8" height="12" fill="#ea580c" />
      {/* Speed Arrow */}
      <path d="M60 35 L 120 35" stroke="#ea580c" strokeWidth="4" markerEnd="url(#arrowhead-fox)" />
      <text x="0" y="-5" className="text-[14px] font-bold fill-orange-700">Лиса: 775 м/мин</text>
    </g>

    {/* Distance marker */}
    <g transform="translate(210, 350)">
      <line x1="0" y1="0" x2="290" y2="0" stroke="#4b5563" strokeWidth="2" strokeDasharray="5 5" />
      <line x1="0" y1="-5" x2="0" y2="5" stroke="#4b5563" strokeWidth="2" />
      <line x1="290" y1="-5" x2="290" y2="5" stroke="#4b5563" strokeWidth="2" />
      <text x="145" y="20" textAnchor="middle" className="text-[14px] font-bold fill-gray-600">Сейчас: 200 м</text>
    </g>

    <defs>
      <marker id="arrowhead-dog" markerWidth="10" markerHeight="7" refX="0" refY="3.5" orient="auto">
        <polygon points="0 0, 10 3.5, 0 7" fill="#92400e" />
      </marker>
      <marker id="arrowhead-fox" markerWidth="10" markerHeight="7" refX="0" refY="3.5" orient="auto">
        <polygon points="0 0, 10 3.5, 0 7" fill="#ea580c" />
      </marker>
    </defs>
  </svg>
);

const RiverDownSchematic = ({ vOwn, vRiver }: { vOwn: string, vRiver: string }) => (
  <svg viewBox="0 0 800 400" className="w-full h-full bg-cyan-50">
    <path d="M0 250 Q 200 230, 400 250 T 800 250" fill="none" stroke="#0ea5e9" strokeWidth="2" opacity="0.3" />
    <path d="M0 300 Q 200 280, 400 300 T 800 300" fill="none" stroke="#0ea5e9" strokeWidth="2" opacity="0.3" />
    
    {/* River Flow Arrows */}
    <g transform="translate(100, 340)">
      <path d="M0 0 L 100 0" stroke="#0ea5e9" strokeWidth="2" markerEnd="url(#arrowhead-blue)" />
      <text x="110" y="5" className="text-[12px] fill-cyan-700 font-bold">Течение: {vRiver} км/ч</text>
    </g>

    {/* Ship */}
    <g transform="translate(300, 180)">
      <path d="M0 40 L 150 40 L 180 0 L 30 0 Z" fill="#334155" />
      <rect x="50" y="-30" width="60" height="30" fill="#475569" />
      <rect x="60" y="-50" width="10" height="20" fill="#1e293b" />
      {/* Speed Arrow */}
      <path d="M190 20 L 280 20" stroke="#334155" strokeWidth="4" markerEnd="url(#arrowhead-dark)" />
      <text x="0" y="-60" className="text-[14px] font-bold fill-slate-800">Собств. скорость: {vOwn} км/ч</text>
      <text x="200" y="50" className="text-[14px] font-bold fill-blue-600">Вниз по реке (ПО течению)</text>
    </g>

    <defs>
      <marker id="arrowhead-blue" markerWidth="10" markerHeight="7" refX="0" refY="3.5" orient="auto">
        <polygon points="0 0, 10 3.5, 0 7" fill="#0ea5e9" />
      </marker>
      <marker id="arrowhead-dark" markerWidth="10" markerHeight="7" refX="0" refY="3.5" orient="auto">
        <polygon points="0 0, 10 3.5, 0 7" fill="#334155" />
      </marker>
    </defs>
  </svg>
);

const RiverUpSchematic = ({ vOwn, vRiver }: { vOwn: string, vRiver: string }) => (
  <svg viewBox="0 0 800 400" className="w-full h-full bg-indigo-50">
    <path d="M0 250 Q 200 230, 400 250 T 800 250" fill="none" stroke="#6366f1" strokeWidth="2" opacity="0.3" />
    
    {/* River Flow Arrows (Right to Left) */}
    <g transform="translate(700, 340)">
      <path d="M0 0 L -100 0" stroke="#6366f1" strokeWidth="2" markerEnd="url(#arrowhead-indigo)" />
      <text x="-110" y="5" textAnchor="end" className="text-[12px] fill-indigo-700 font-bold">Течение: {vRiver} км/ч</text>
    </g>

    {/* Boat */}
    <g transform="translate(250, 180)">
      <path d="M0 40 L 120 40 L 100 0 L 20 0 Z" fill="#4338ca" />
      <rect x="30" y="-15" width="40" height="15" fill="#4f46e5" />
      {/* Speed Arrow (Right) */}
      <path d="M130 20 L 220 20" stroke="#4338ca" strokeWidth="4" markerEnd="url(#arrowhead-indigo)" />
      <text x="0" y="-30" className="text-[14px] font-bold fill-indigo-900">Собств. скорость: {vOwn} км/ч</text>
      <text x="0" y="50" className="text-[14px] font-bold fill-indigo-600">Вверх по реке (ПРОТИВ течения)</text>
    </g>

    <defs>
      <marker id="arrowhead-indigo" markerWidth="10" markerHeight="7" refX="0" refY="3.5" orient="auto">
        <polygon points="0 0, 10 3.5, 0 7" fill="currentColor" />
      </marker>
    </defs>
  </svg>
);

const RiverLakeSchematic = ({ vRiver, vLake, direction }: { vRiver: string, vLake: string, direction: 'up' | 'down' }) => (
  <svg viewBox="0 0 800 400" className="w-full h-full bg-emerald-50">
    {/* River Section */}
    <rect x="0" y="0" width="400" height="400" fill="#f0fdf4" />
    <text x="200" y="30" textAnchor="middle" className="text-[16px] font-bold fill-emerald-800">РЕКА (v_теч = {vRiver} км/ч)</text>
    <path d="M0 200 L 400 200" stroke="#10b981" strokeWidth="2" strokeDasharray="5 5" />
    
    {/* Lake Section */}
    <rect x="400" y="0" width="400" height="400" fill="#ecfdf5" />
    <text x="600" y="30" textAnchor="middle" className="text-[16px] font-bold fill-teal-800">ОЗЕРО (v_теч = 0)</text>
    
    {/* Boat in River */}
    <g transform="translate(150, 150)">
      <path d="M0 30 L 80 30 L 70 0 L 10 0 Z" fill="#065f46" />
      {/* Own Speed Arrow (Right) */}
      <path d="M80 15 L 130 15" stroke="#065f46" strokeWidth="3" markerEnd="url(#arrowhead-emerald)" />
      {/* River Speed Arrow */}
      <path 
        d={direction === 'up' ? "M0 15 L -50 15" : "M80 25 L 130 25"} 
        stroke={direction === 'up' ? "#ef4444" : "#10b981"} 
        strokeWidth="2" 
        markerEnd={direction === 'up' ? "url(#arrowhead-red-small)" : "url(#arrowhead-emerald)"} 
      />
      <text x="40" y="50" textAnchor="middle" className="text-[12px] font-bold fill-emerald-900">{direction === 'up' ? 'Против течения' : 'По течению'}</text>
    </g>

    {/* Boat in Lake */}
    <g transform="translate(550, 150)">
      <path d="M0 30 L 80 30 L 70 0 L 10 0 Z" fill="#0f766e" />
      <path d="M80 15 L 130 15" stroke="#0f766e" strokeWidth="3" markerEnd="url(#arrowhead-emerald)" />
      <text x="40" y="50" textAnchor="middle" className="text-[12px] font-bold fill-teal-900">По озеру (v = {vLake} км/ч)</text>
    </g>

    <defs>
      <marker id="arrowhead-emerald" markerWidth="10" markerHeight="7" refX="0" refY="3.5" orient="auto">
        <polygon points="0 0, 10 3.5, 0 7" fill="currentColor" />
      </marker>
      <marker id="arrowhead-red-small" markerWidth="8" markerHeight="5" refX="0" refY="2.5" orient="auto">
        <polygon points="0 0, 8 2.5, 0 5" fill="#ef4444" />
      </marker>
    </defs>
  </svg>
);

const RiverUpDownCombinedSchematic = ({ vOwn, vRiver }: { vOwn: string, vRiver: string }) => (
  <svg viewBox="0 0 800 400" className="w-full h-full bg-blue-50">
    <path d="M0 150 L 800 150" stroke="#3b82f6" strokeWidth="1" strokeDasharray="10 5" opacity="0.3" />
    <path d="M0 250 L 800 250" stroke="#3b82f6" strokeWidth="1" strokeDasharray="10 5" opacity="0.3" />
    
    {/* Top: Downstream */}
    <g transform="translate(100, 80)">
      <path d="M0 30 L 100 30 L 90 0 L 10 0 Z" fill="#1e40af" />
      <path d="M110 15 L 180 15" stroke="#1e40af" strokeWidth="3" markerEnd="url(#arrowhead-blue-right)" />
      <text x="0" y="-10" className="text-[12px] font-bold fill-blue-900">По течению (2 ч)</text>
    </g>

    {/* Bottom: Upstream */}
    <g transform="translate(600, 280)">
      <path d="M0 30 L 100 30 L 90 0 L 10 0 Z" fill="#1e3a8a" />
      <path d="M-10 15 L -80 15" stroke="#1e3a8a" strokeWidth="3" markerEnd="url(#arrowhead-blue-main)" />
      <text x="100" y="-10" textAnchor="end" className="text-[12px] font-bold fill-blue-900">Против течения (3 ч)</text>
    </g>

    {/* Center info */}
    <text x="400" y="200" textAnchor="middle" className="text-[16px] font-bold fill-blue-800">
      v_собств = {vOwn} км/ч | v_теч = {vRiver} км/ч
    </text>

    <defs>
      <marker id="arrowhead-blue-main" markerWidth="10" markerHeight="7" refX="0" refY="3.5" orient="auto">
        <polygon points="0 0, 10 3.5, 0 7" fill="currentColor" />
      </marker>
    </defs>
  </svg>
);

const RiverSpeedCalcSchematic = () => (
  <svg viewBox="0 0 800 400" className="w-full h-full bg-purple-50">
    <rect x="100" y="100" width="600" height="200" rx="20" fill="white" stroke="#a855f7" strokeWidth="2" />
    
    <g transform="translate(150, 150)">
      <text x="0" y="0" className="text-[16px] font-bold fill-purple-900">Дано:</text>
      <text x="20" y="30" className="text-[14px] fill-purple-700">v_по_теч = 18.3 км/ч</text>
      <text x="20" y="60" className="text-[14px] fill-purple-700">v_теч = 3.6 км/ч</text>
    </g>

    <g transform="translate(450, 150)">
      <text x="0" y="0" className="text-[16px] font-bold fill-purple-900">Найти:</text>
      <text x="20" y="30" className="text-[14px] fill-purple-700">1) v_против_теч = ?</text>
      <text x="20" y="60" className="text-[14px] fill-purple-700">2) S_против_теч за 4 ч = ?</text>
    </g>

    <path d="M400 130 L 400 270" stroke="#e9d5ff" strokeWidth="2" />
    
    <text x="400" y="350" textAnchor="middle" className="text-[16px] font-bold fill-purple-800 italic">
      v_собств = v_по_теч - v_теч
    </text>
  </svg>
);

// --- Data ---

const TASKS: Task[] = [
  {
    id: '5.448',
    number: '5.448',
    text: 'Одна труба может наполнить бассейн за 9 ч, а другая — за 12 ч. Какая часть бассейна будет заполнена после того, как первая труба отработает 4 ч, а вторая — 5 ч?',
    customIllustration: <PoolSchematic />,
    answer: '31/36',
    hint: 'Найдите производительность каждой трубы (1/9 и 1/12) и умножьте на время работы.',
    icon: <Waves className="w-6 h-6 text-blue-500" />
  },
  {
    id: '5.449',
    number: '5.449',
    text: 'Два велосипедиста двигаются навстречу друг другу. Первый велосипедист за 1 ч проезжает 1/5 расстояния между ними, а второй — 1/4 этого расстояния. На какую часть расстояния они сближаются каждый час?',
    customIllustration: <CyclistSchematic />,
    answer: '9/20',
    hint: 'Сложите части расстояния, которые проезжает каждый велосипедист за час.',
    icon: <Bike className="w-6 h-6 text-orange-500" />
  },
  {
    id: '5.454',
    number: '5.454',
    text: 'От железнодорожной станции Вешенки в 12 ч отправился скорый поезд со скоростью 70 км/ч. На 3 ч раньше с этой же станции был отправлен в том же направлении товарный поезд. В 16 ч того же дня скорый и товарный поезда прибыли в пункт назначения Солнечное. Найдите скорость товарного поезда.',
    customIllustration: <TrainSchematic />,
    answer: '40',
    hint: 'Сначала найдите расстояние (скорость скорого * время в пути). Затем разделите его на время товарного поезда.',
    icon: <TrainFront className="w-6 h-6 text-slate-600" />
  },
  {
    id: '5.455',
    number: '5.455',
    text: 'Собака гонится за лисой со скоростью 800 м/мин, а лиса убегает от неё со скоростью 775 м/мин. Какое расстояние будет между ними через 3 мин, если сейчас между ними 200 м?',
    customIllustration: <DogFoxSchematic />,
    answer: '125',
    hint: 'Найдите скорость сближения (разность скоростей) и сколько метров собака отыграет за 3 минуты.',
    icon: <Dog className="w-6 h-6 text-amber-600" />
  },
  {
    id: '6.55a',
    number: '6.55 (а)',
    text: 'Найдите скорость движения теплохода, если скорость течения реки 5 км/ч, собственная скорость теплохода (скорость в стоячей воде) 31 км/ч и теплоход идёт вниз по реке.',
    customIllustration: <RiverDownSchematic vOwn="31" vRiver="5" />,
    answer: '36',
    hint: 'При движении по течению (вниз) скорости складываются.',
    icon: <Waves className="w-6 h-6 text-cyan-500" />
  },
  {
    id: '6.55b',
    number: '6.55 (б)',
    text: 'Найдите скорость движения катера, если скорость течения 4 км/ч, а собственная скорость катера 16 км/ч и катер идёт вверх по реке.',
    customIllustration: <RiverUpSchematic vOwn="16" vRiver="4" />,
    answer: '12',
    hint: 'При движении против течения (вверх) из собственной скорости вычитается скорость течения.',
    icon: <Waves className="w-6 h-6 text-indigo-500" />
  },
  {
    id: '6.56-1',
    number: '6.56 (1)',
    text: 'Катер шёл с постоянной собственной скоростью сначала 3 ч вверх по реке, а затем 2 ч по озеру. Какое расстояние прошёл катер, если его скорость по озеру была 15 км/ч, а скорость течения реки — 3 км/ч?',
    customIllustration: <RiverLakeSchematic vRiver="3" vLake="15" direction="up" />,
    answer: '66',
    hint: 'Скорость по озеру — это собственная скорость. Найдите скорость против течения и посчитайте путь на каждом участке.',
    icon: <Calculator className="w-6 h-6 text-emerald-500" />
  },
  {
    id: '6.56-2',
    number: '6.56 (2)',
    text: 'Теплоход шёл с постоянной собственной скоростью сначала 4 ч вниз по реке, а затем 2 ч по озеру. Какое расстояние прошёл теплоход, если его скорость по озеру была 25 км/ч, а скорость течения реки — 2 км/ч?',
    customIllustration: <RiverLakeSchematic vRiver="2" vLake="25" direction="down" />,
    answer: '158',
    hint: 'Найдите скорость по течению и общий путь.',
    icon: <Calculator className="w-6 h-6 text-rose-500" />
  },
  {
    id: '6.125',
    number: '6.125',
    text: 'Моторная лодка двигалась 2 ч по течению реки и 3 ч против течения. Какое расстояние преодолела моторная лодка, если её собственная скорость равна 10,5 км/ч, а скорость течения реки — 2,5 км/ч?',
    customIllustration: <RiverUpDownCombinedSchematic vOwn="10.5" vRiver="2.5" />,
    answer: '50',
    hint: 'Посчитайте путь по течению и путь против течения отдельно, затем сложите.',
    icon: <Waves className="w-6 h-6 text-blue-600" />
  },
  {
    id: '6.126',
    number: '6.126',
    text: 'Скорость моторной лодки по течению реки равна 18,3 км/ч, а скорость течения — 3,6 км/ч. Найдите скорость моторной лодки против течения реки. Какое расстояние она пройдёт против течения за 4 ч?',
    customIllustration: <RiverSpeedCalcSchematic />,
    answer: '44.4',
    hint: 'Сначала найдите собственную скорость (скорость по течению - течение), затем скорость против течения (собственная - течение).',
    icon: <Calculator className="w-6 h-6 text-purple-500" />
  }
];

// --- Components ---

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [inputValue, setInputValue] = useState('');
  const [numerator, setNumerator] = useState('');
  const [denominator, setDenominator] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [status, setStatus] = useState<'idle' | 'correct' | 'incorrect' | 'failed'>('idle');
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const currentTask = TASKS[currentIndex];

  const checkAnswer = () => {
    let userFinalAnswer = '';
    
    // Prioritize fraction if both numerator and denominator are provided
    if (numerator.trim() && denominator.trim()) {
      userFinalAnswer = `${numerator.trim()}/${denominator.trim()}`;
    } else {
      userFinalAnswer = inputValue.trim().replace(',', '.');
    }

    const isCorrect = userFinalAnswer === currentTask.answer;

    if (isCorrect) {
      setStatus('correct');
      setScore(prev => prev + (attempts === 0 ? 10 : 5));
    } else {
      const nextAttempts = attempts + 1;
      setAttempts(nextAttempts);
      if (nextAttempts >= 2) {
        setStatus('failed');
      } else {
        setStatus('incorrect');
      }
    }
  };

  const nextTask = () => {
    if (currentIndex < TASKS.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setInputValue('');
      setNumerator('');
      setDenominator('');
      setAttempts(0);
      setStatus('idle');
      setShowHint(false);
    } else {
      setIsFinished(true);
    }
  };

  const restart = () => {
    setCurrentIndex(0);
    setInputValue('');
    setNumerator('');
    setDenominator('');
    setAttempts(0);
    setStatus('idle');
    setScore(0);
    setIsFinished(false);
    setShowHint(false);
  };

  if (isFinished) {
    return (
      <div className="min-h-screen bg-[#f5f5f5] flex items-center justify-center p-4 font-sans">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-3xl shadow-xl p-8 max-w-md w-full text-center"
        >
          <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Trophy className="w-10 h-10 text-emerald-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Тренажер завершен!</h1>
          <p className="text-gray-500 mb-8">Отличная работа! Вы прошли все задачи.</p>
          
          <div className="bg-gray-50 rounded-2xl p-6 mb-8">
            <div className="text-sm text-gray-400 uppercase tracking-widest mb-1">Ваш результат</div>
            <div className="text-5xl font-light text-gray-900">{score} <span className="text-xl text-gray-400">очков</span></div>
          </div>

          <button 
            onClick={restart}
            className="w-full bg-gray-900 text-white py-4 rounded-2xl font-medium hover:bg-black transition-colors flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-5 h-5" />
            Попробовать снова
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f5f5f5] text-gray-900 font-sans p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <header className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Математический Тренажер</h1>
            <p className="text-sm text-gray-500">Задачи на движение и производительность</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="text-[10px] uppercase tracking-widest text-gray-400 font-semibold">Очки</div>
              <div className="text-xl font-medium tabular-nums">{score}</div>
            </div>
            <div className="h-10 w-[1px] bg-gray-200" />
            <div className="text-right">
              <div className="text-[10px] uppercase tracking-widest text-gray-400 font-semibold">Прогресс</div>
              <div className="text-xl font-medium tabular-nums">{currentIndex + 1} / {TASKS.length}</div>
            </div>
          </div>
        </header>

        {/* Progress Bar */}
        <div className="h-1.5 w-full bg-gray-200 rounded-full mb-8 overflow-hidden">
          <motion.div 
            className="h-full bg-gray-900"
            initial={{ width: 0 }}
            animate={{ width: `${((currentIndex + 1) / TASKS.length) * 100}%` }}
          />
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Task Card */}
          <div className="lg:col-span-3 space-y-6">
            <motion.div 
              key={currentTask.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-[32px] shadow-sm border border-gray-100 overflow-hidden"
            >
              <div className="relative aspect-video bg-gray-100">
                {currentTask.customIllustration ? (
                  currentTask.customIllustration
                ) : (
                  <img 
                    src={currentTask.illustration} 
                    alt="Task illustration" 
                    className="w-full h-full object-cover opacity-90"
                    referrerPolicy="no-referrer"
                  />
                )}
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1.5 rounded-full text-xs font-bold shadow-sm flex items-center gap-2">
                  {currentTask.icon}
                  Задача {currentTask.number}
                </div>
              </div>
              <div className="p-8">
                <p className="text-lg leading-relaxed text-gray-700 font-medium">
                  {currentTask.text}
                </p>
              </div>
            </motion.div>

            <div className="bg-amber-50 rounded-2xl p-4 border border-amber-100">
              <button 
                onClick={() => setShowHint(!showHint)}
                className="flex items-center gap-3 w-full text-left group"
              >
                <HelpCircle className="w-5 h-5 text-amber-500 shrink-0" />
                <span className="text-sm font-bold text-amber-900 uppercase tracking-wider group-hover:underline">
                  Подсказка
                </span>
              </button>
              <AnimatePresence>
                {showHint && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <p className="text-sm text-amber-800 italic mt-3 pt-3 border-t border-amber-200">
                      {currentTask.hint}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Interaction Panel */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-[32px] shadow-sm border border-gray-100 p-8">
              <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-6">Ваш ответ</h3>
              
              <div className="space-y-6">
                <div className="text-sm text-gray-500 font-medium">Введите число или дробь:</div>
                
                <div className="flex flex-col md:flex-row items-center gap-8">
                  {/* Single Number Input */}
                  <div className="flex-1 w-full">
                    <div className="text-[10px] uppercase font-bold text-gray-400 mb-2">Число</div>
                    <input 
                      type="text"
                      value={inputValue}
                      onChange={(e) => {
                        setInputValue(e.target.value);
                        if (e.target.value) { setNumerator(''); setDenominator(''); }
                      }}
                      disabled={status === 'correct' || status === 'failed'}
                      placeholder="0"
                      className="w-full bg-gray-50 border-2 border-transparent focus:border-gray-900 focus:bg-white rounded-2xl px-4 py-4 text-center text-xl font-medium transition-all outline-none disabled:opacity-50"
                      onKeyDown={(e) => e.key === 'Enter' && status === 'idle' && checkAnswer()}
                    />
                  </div>

                  <div className="text-gray-300 font-light text-2xl hidden md:block">ИЛИ</div>

                  {/* Fraction Input */}
                  <div className="flex flex-col items-center">
                    <div className="text-[10px] uppercase font-bold text-gray-400 mb-2">Дробь</div>
                    <div className="flex flex-col items-center gap-1">
                      <input 
                        type="text"
                        value={numerator}
                        onChange={(e) => {
                          setNumerator(e.target.value);
                          if (e.target.value) setInputValue('');
                        }}
                        disabled={status === 'correct' || status === 'failed'}
                        className="w-16 bg-gray-50 border-2 border-transparent focus:border-gray-900 focus:bg-white rounded-lg px-2 py-2 text-center text-lg font-medium transition-all outline-none disabled:opacity-50"
                        placeholder="?"
                      />
                      <div className="w-20 h-[3px] bg-gray-900 rounded-full" />
                      <input 
                        type="text"
                        value={denominator}
                        onChange={(e) => {
                          setDenominator(e.target.value);
                          if (e.target.value) setInputValue('');
                        }}
                        disabled={status === 'correct' || status === 'failed'}
                        className="w-16 bg-gray-50 border-2 border-transparent focus:border-gray-900 focus:bg-white rounded-lg px-2 py-2 text-center text-lg font-medium transition-all outline-none disabled:opacity-50"
                        placeholder="?"
                      />
                    </div>
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  {status === 'idle' && (
                    <motion.button
                      key="check"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onClick={checkAnswer}
                      disabled={!inputValue.trim() && (!numerator.trim() || !denominator.trim())}
                      className="w-full bg-gray-900 text-white py-4 rounded-2xl font-medium hover:bg-black transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Проверить
                    </motion.button>
                  )}

                  {(status === 'correct' || status === 'failed') && (
                    <motion.button
                      key="next"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      onClick={nextTask}
                      className="w-full bg-emerald-600 text-white py-4 rounded-2xl font-medium hover:bg-emerald-700 transition-colors flex items-center justify-center gap-2"
                    >
                      {currentIndex === TASKS.length - 1 ? 'Завершить' : 'Следующая задача'}
                      <ArrowRight className="w-5 h-5" />
                    </motion.button>
                  )}

                  {status === 'incorrect' && (
                    <motion.button
                      key="retry"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      onClick={() => setStatus('idle')}
                      className="w-full bg-orange-500 text-white py-4 rounded-2xl font-medium hover:bg-orange-600 transition-colors flex items-center justify-center gap-2"
                    >
                      <RotateCcw className="w-5 h-5" />
                      Попробовать еще раз
                    </motion.button>
                  )}
                </AnimatePresence>
              </div>

              {/* Feedback Messages */}
              <div className="mt-8">
                <AnimatePresence mode="wait">
                  {status === 'correct' && (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex items-center gap-3 text-emerald-600 bg-emerald-50 p-4 rounded-2xl"
                    >
                      <CheckCircle2 className="w-6 h-6" />
                      <span className="font-semibold">Верно! +{attempts === 0 ? 10 : 5} очков</span>
                    </motion.div>
                  )}

                  {status === 'incorrect' && (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex items-center gap-3 text-orange-600 bg-orange-50 p-4 rounded-2xl"
                    >
                      <XCircle className="w-6 h-6" />
                      <div>
                        <div className="font-semibold">Не совсем так</div>
                        <div className="text-xs opacity-80">У вас осталась 1 попытка</div>
                      </div>
                    </motion.div>
                  )}

                  {status === 'failed' && (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex flex-col gap-3 text-rose-600 bg-rose-50 p-4 rounded-2xl"
                    >
                      <div className="flex items-center gap-3">
                        <XCircle className="w-6 h-6" />
                        <span className="font-semibold">Попытки закончились</span>
                      </div>
                      <div className="text-sm border-t border-rose-100 pt-2 mt-1">
                        Правильный ответ: <span className="font-bold text-lg">{currentTask.answer}</span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Stats/Info */}
            <div className="bg-gray-900 rounded-[32px] p-8 text-white">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold uppercase tracking-widest text-gray-400">Статус</span>
                <span className="text-xs bg-white/10 px-2 py-1 rounded uppercase">Live</span>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-400 text-sm">Попыток использовано</span>
                  <span className="font-mono">{attempts} / 2</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400 text-sm">Сложность</span>
                  <span className="text-amber-400 text-sm font-medium">Средняя</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
