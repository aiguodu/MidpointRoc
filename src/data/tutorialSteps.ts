import { ReactNode } from 'react';
import { BookOpen, Scissors, Search, Link, Calculator, Target } from 'lucide-react';
import React from 'react';

export interface StepData {
  id: number;
  title: string;
  icon: ReactNode;
  desc: string;
  detail: string;
  tts: string;
  theta: number; // The rotation angle of triangle AMN in radians
}

export const tutorialSteps: StepData[] = [
  {
    id: 0,
    title: "第一步：解题思路",
    icon: React.createElement(BookOpen, { className: "w-5 h-5" }),
    desc: "观察图形，明确已知条件与核心目标。",
    detail: "已知 △ABC 和 △AMN 均为等腰直角三角形，且 ∠ACB = ∠ANM = 90°。\n点 D, E, F 分别是线段 CM, BC, MN 的中点。\n目标：求线段 EF 的最小值。",
    tts: "同学们好，今天我们来看一道经典的几何动点最值问题。题目中有两个等腰直角三角形，还有一个绕着顶点A旋转的三角形AMN。要求线段EF的最小值。遇到多个中点，我们首先要想到三角形的中位线定理。",
    theta: 1.22, // ~70 degrees, initial state matching the image
  },
  {
    id: 1,
    title: "第二步：构造中位线",
    icon: React.createElement(Scissors, { className: "w-5 h-5" }),
    desc: "连接 BM, CN，利用中点构造中位线。",
    detail: "∵ D, E, F 分别是 CM, BC, MN 的中点\n∴ 在 △BCM 中，DE 是中位线，DE ∥ BM 且 DE = ½BM\n∴ 在 △CMN 中，DF 是中位线，DF ∥ CN 且 DF = ½CN",
    tts: "我们连接BM和CN。你看，因为D、E、F都是中点，所以DE和DF分别是这两个三角形的中位线。这样就把分散的线段联系起来了。DE平行且等于BM的一半，DF平行且等于CN的一半。",
    theta: 1.22,
  },
  {
    id: 2,
    title: "第三步：寻找隐藏的相似",
    icon: React.createElement(Search, { className: "w-5 h-5" }),
    desc: "证明 △ABM ∽ △ACN。",
    detail: "∵ △ABC 和 △AMN 是等腰直角三角形\n∴ AB/AC = √2, AM/AN = √2\n又∵ ∠BAM = 45° - ∠MAC = ∠CAN\n∴ △ABM ∽ △ACN (SAS)",
    tts: "接下来，我们要找找BM和CN的关系。观察这两个细长的三角形ABM和ACN。因为它们是由等腰直角三角形旋转得到的，很容易证明它们相似，相似比刚好是根号2。",
    theta: 1.22,
  },
  {
    id: 3,
    title: "第四步：确定 DE 与 DF 的关系",
    icon: React.createElement(Link, { className: "w-5 h-5" }),
    desc: "结合相似与中位线，得出数量与位置关系，并推导夹角。",
    detail: "设 BM 与 AC 交于点 O，BM 与 CN 交于点 P。\n∵ △ABM ∽ △ACN ∴ ∠ABM = ∠ACN\n又∵ ∠AOB = ∠POC (对顶角)\n∴ ∠BPC = ∠BAC = 45°\n∵ DE∥BM, DF∥CN\n∴ 根据平行线同旁内角等关系可得 ∠FDE = 180° - 45° = 135°\n且 DE = ½BM = ½(√2 CN) = √2 DF",
    tts: "我们设BM和AC交于点O，BM和CN交于点P。因为刚才证明了相似，所以角ABM等于角ACN。再加上对顶角相等，我们可以推导出，BM和CN的夹角BPC，就等于角BAC，也就是45度。因为DE和DF分别平行于BM和CN，根据平行线的性质，它们之间的夹角FDE就是180度减去45度，等于135度。同时长度上，DE等于根号2倍的DF。",
    theta: 1.22,
  },
  {
    id: 4,
    title: "第五步：构造直角三角形求 EF",
    icon: React.createElement(Calculator, { className: "w-5 h-5" }),
    desc: "作垂线构造直角三角形，利用勾股定理求 EF 与 CN 的关系。",
    detail: "过点 F 作 ED 的延长线的垂线，垂足为 H。\n∵ ∠FDE = 135° ∴ ∠FDH = 45°\n∴ △FDH 是等腰直角三角形\n∴ DH = FH = (√2 / 2) DF\n在 Rt△FHE 中，EH = ED + DH = √2 DF + (√2 / 2) DF = (3√2 / 2) DF\n根据勾股定理：\nEF² = EH² + FH² = (18/4)DF² + (2/4)DF² = 5DF²\n∴ EF = √5 DF = (√5 / 2) CN",
    tts: "在三角形DEF中，我们知道两边关系和135度的夹角。初中阶段，遇到135度，我们通常会构造直角三角形。过点F向ED的延长线作垂线，交点为H。这样就得到了一个含有45度的等腰直角三角形FDH。利用勾股定理，我们可以算出EH和FH的长度，再在大的直角三角形FHE中用一次勾股定理，就能得出EF等于根号5倍的DF，也就是二分之根号五倍的CN。",
    theta: 1.22,
  },
  {
    id: 5,
    title: "第六步：动点转化，求最小值",
    icon: React.createElement(Target, { className: "w-5 h-5" }),
    desc: "将 EF 的最小值转化为求 CN 的最小值。",
    detail: "∵ EF = (√5 / 2) CN\n点 C 为定点，点 N 在以 A 为圆心，1 为半径的圆上运动。\n当 A, N, C 三点共线时，CN 取得最小值：\nCN_min = AC - AN = 3 - 1 = 2\n∴ EF_min = (√5 / 2) × 2 = √5",
    tts: "既然EF和CN成正比，要求EF的最小值，就只需要让CN最短。点C是固定的，点N在圆上转动。当A、N、C三点连成一条直线时，CN最短，长度为2。所以EF的最小值就是根号5。这道题我们就完美解决了！",
    theta: Math.PI / 2, // 90 degrees, N is directly below A on the line AC
  }
];
