import { useState, useEffect, useCallback, useMemo } from "react";
import { useAccount, usePublicClient } from "wagmi";
import { motion, AnimatePresence } from "framer-motion";
import {toast} from "react-hot-toast";
import { 
  FiActivity,
  FiShoppingBag,
  FiTag,
  FiDollarSign,
  FiUser,
  FiClock,
  FiTrendingUp,
  FiRefreshCw,
  FiFilter,
  FiSearch,
  FiExternalLink,
  FiEye,
  FiArrowRight,
  FiPlus,
  FiEdit,
} from "react-icons/fi";

const analytics = () => {
  return <div>analytics</div>;
};

export default analytics;
