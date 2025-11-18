import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import { useAccount, usePublicClient, useWalletClient } from "wagmi";
import { motion, AnimatePresence } from "framer-motion";
import {toast} from "react-hot-toast";
import { 
  FiUpload,
  FiImage,
  FiDollarSign,
  FiPercent,
  FiUser,
  FiTag,
  FiInfo,
  FiCheck,
  FiAlertCircle,
  FiZap,
  FiStar,
  FiGift,
  FiTrendingUp,
  FiShield,
} from "react-icons/fi";

const create = () => {
  return <div>create</div>;
};

export default create;
