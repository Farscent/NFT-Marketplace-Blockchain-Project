import {useState, useEffect, use} from "react";
import { useAccount} from "wagmi";
import { motion, AnimatePresence } from "framer-motion";
import {useForm, ValidationError} from "@formspree/react";
import {
  FiArrowRight,
  FiStar,
  FiShield,
  FiZap,
  FiTrendingUp,
  FiUsers,
  FiDollarSign,
  FiEye,
  FiHeart,
  FiShoppingBag,
  FiPlus,
  FiGlobe,
  FiLayers,
  FiAward,
  FiTarget,
  FiPlay,
  FiChevronRight,
  FiChevronDown,
  FiCheck,
  FiX,
  FiMail,
  FiTwitter,
  FiGithub,
  FiLinkedin,
  FiInstagram,
  FiMessageSquare,
  FiCpu,
  FiBarChart,
  FiActivity,
  FiImage,
  FiPieChart,
  FiTool,
  FiLock,
  FiUser,
} from "react-icons/fi";

const stats = [
  { label: "Total NFTs", value: "10K+", icon: FiImage },
  { label: "Active Users", value: "3K+", icon: FiUsers },
  { label: "Total Volume", value: "2.4M ETH", icon: FiDollarSign },
  { label: "Collections", value: "300", icon: FiLayers },
];

const features = [
  {
    icon: FiShield,
    title: "Secure Transactions",
    description: "Experience safe and secure NFT transactions powered by blockchain technology.",
    color: "bg-blue-500",
  },
  {
    icon: FiZap,
    title: "Fast Performance",
    description: 
      "Enjoy lightning-fast browsing and trading of NFTs on our optimized platform.",
    color: "bg-yellow-500",
  },
  {   
    icon: FiTrendingUp,
    title: "Analytics & Insights",
    description: 
      "Check detailed analytics to make informed decisions on your NFT investments.",
    color: "bg-green-500",
  },
  {
    icon: FiAward,
    title: "Exclusive Rewards",
    description: 
      "Unlock special rewards and benefits as an active creator of our NFT community.",
    color: "bg-purple-500",
  },
  {
    icon: FiGlobe,
    title: "UGM-oriented Marketplace",
    description: 
      "Access a diverse range of NFTs from UGM-based creators.",
    color: "bg-indigo-500",
  },
  {
    icon: FiLock,
    title: "Privacy Focused",
    description: 
      "Your data and transactions are protected with top-tier privacy measures.",
    color: "bg-red-500",
  },
];

const FORMSPREE_API = process.env.NEXT_PUBLIC_FORMSPREE_API;

export default function index() {
  const { isConnected } = useAccount();
  const [activeFeature, setActiveFeature] = useState(0);
  const [openFaq, setOpenFaq] = useState(null);

  const [state, handleSubmit] = useForm(FORMSPREE_API);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % features.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

}

const index = () => {
  return <div>index</div>;
};


