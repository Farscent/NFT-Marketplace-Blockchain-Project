import { useState, useEffect } from "react";
import { useAccount, usePublicClient, useWalletClient } from "wagmi";
import { motion, AnimatePresence } from "framer-motion";
import {toast} from "react-hot-toast";
import { 
  FiList,
  FiTag,
  FiDollarSign,
  FiClock,
  FiEye,
  FiEdit3,
  FiX,
  FiTrendingUp,
  FiShoppingBag,
  FiRefreshCw,
  FiFilter,
  FiSearch,
  FiPlus,
  FiBarChart,
  FiZap,
} from "react-icons/fi";

const mylistings = () => {
  return (
    <div>my-listings</div>
  )
}

export default mylistings