import { useState, useEffect, use } from "react";
import { useAccount, usePublicClient, useWalletClient } from "wagmi";
import { motion, AnimatePresence } from "framer-motion";
import {toast} from "react-hot-toast";
import { 
  FiUser,
  FiEdit3,
  FiTag,
  FiEye,
  FiFilter,
  FiGrid,
  FiList,
  FiPlus,
  FiRefreshCw,
  FiTrendingUp,
  FiDollarSign,
  FiShoppingBag,
  FiBarChart,
  FiStar,
  FiZap,
  FiHeart,
  FiPackage,
  FiActivity,
  FiAward,
  FiSearch,
  FiX,
  FiSliders,
  FiArrowRight,
  FiCpu,
  FiGlobe,
  FiShield,
  FiGift,
  FiChevronDown,
  FiLayers,
  FiBox,
  FiImage,
  FiCodesandbox,
} from "react-icons/fi";

import Layout from "../components/Layout/Layout";
import NFTCard from "../components/NFT/NFTCard";
import NFTDetailModal from "../components/NFT/NFTDetailModal";
import StatsCard from "../components/Stats/StatsCard";
import LoadingSpinner from "../components/UI/LoadingSpinner";

import { 
  fetchMyNFTs,
  resellToken,
  updateItemPrices,
  getListingPrice,
} from "../lib/contracts/functions"

export default function mynfts(){
  const {address, isConnected} = useAccount();
  const publicClient = usePublicClient();
  const {data: walletClient } = useWalletClient();

  const [myNFTs, setmyNFTs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [filter, setFilter] = useState("all");
  const [viewMode, setViewMode] = useState("grid");
  const [showEditModal, setshowEditModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [editingNFT, setEditingNFT] = useState(null);
  const [selectedNFT, setSelectedNFT] = useState(null);
  const [listingPrice, setListingPrice] = useState("0");
  const [reselling, setReselling] = useState(false);
}

const mynfts = () => {
  return (
    <div>my-nfts</div>
  )
}

