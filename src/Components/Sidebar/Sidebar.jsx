import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';

// Icons
import { MdSettings, MdCategory,MdReport,MdOutlineAccountBalance  } from 'react-icons/md';
import { FaTags, FaBoxOpen, FaFileInvoice, FaShoppingCart, FaChartBar } from 'react-icons/fa';
import { GiSwapBag } from "react-icons/gi";

const iconMap = {
  Unit: <MdSettings size={18} />,
  GST: <FaTags size={18} />,
  Category: <MdCategory size={18} />,
  Product: <FaBoxOpen size={18} />,
  Invoice: <FaFileInvoice size={18} />,
  Purchase: <FaShoppingCart size={18} />,
  PurchaseReport: <FaChartBar size={18} />,
  InvoiceReport: <MdReport size={18} />,
  Balancesheet: <MdOutlineAccountBalance size={18} />,
  Stock: <GiSwapBag size={18} />,
};

const itemVariants = {
  initial: { opacity: 0, x: -10 },
  animate: { opacity: 1, x: 0 },
  hover: { scale: 1.09 },
  tap: { scale: 0.97 },
};

const Sidebar = ({ menuItems }) => {
  return (
    <div className="bg-gradient-to-b from-blue-600 via-blue-900 to-blue-300 text-white w-44 p-3 space-y-4">
      <h1 className="text-2xl font-bold mb-6 ">ORMatrix</h1>
      <div className="space-y-4">
        {menuItems.map(({ name, path }) => (
          <NavLink
            key={name}
            to={path}
            className="block"
          >
            {({ isActive }) => (
              <motion.div
                initial="initial"
                animate="animate"
                whileHover="hover"
                whileTap="tap"
                variants={itemVariants}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className={`cursor-pointer p-2 flex space-y-8 justify-between w-36 items-center rounded hover:bg-blue-600 ${
                  isActive ? 'bg-blue-600 font-semibold' : ''
                }`}
              >
                <div className="flex items-center  space-x-2">
                  <span className=''>{iconMap[name]}</span>
                  <span>{name}</span>
                  <span className=" ">&gt;</span>
                </div>
                
              </motion.div>
            )}
          </NavLink>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;
