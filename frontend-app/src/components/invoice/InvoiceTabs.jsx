export const InvoiceTabs = ({ activeTab, onTabChange }) => {
  const tabs = [
    { label: "All", count: 128 },
    { label: "Review", count: 24 },
    { label: "Approved", count: 76 },
    { label: "Archived", count: 3 },
  ];

  return (
    <div className="flex items-center gap-6 px-6 pt-4 pb-2 bg-white text-sm font-medium">
      {tabs.map((tab) => (
        <button
          key={tab.label}
          onClick={() => onTabChange(tab.label)}
          className={`flex items-center gap-1 border-b-2 pb-1 transition-colors duration-200 ${
            activeTab === tab.label
              ? "text-[#6366f1] border-[#6366f1]"
              : "text-gray-500 border-transparent hover:text-black"
          }`}
        >
          <span className="text-sm">{tab.label}</span>
          <span className="text-[13px] font-bold">{tab.count}</span>
        </button>
      ))}
    </div>
  );
};
