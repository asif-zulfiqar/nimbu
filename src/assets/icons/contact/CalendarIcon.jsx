const CalendarIcon = () => {
  return (
    <svg aria-hidden="true" width="64" height="64" viewBox="0 0 64 64">
      <rect width="64" height="64" rx="8" className="fill-tile" />
      <path
        className="fill-muted"
        fillRule="evenodd"
        clipRule="evenodd"
        d="M22 12.800a2.400 2.400 0 0 1 2.400 2.400v2.400h15.200v-2.400a2.400 2.400 0 0 1 4.800 0v2.400H46a5.200 5.200 0 0 1 5.200 5.200V46a5.200 5.200 0 0 1-5.200 5.200H18a5.200 5.200 0 0 1-5.200-5.200V22.800a5.200 5.200 0 0 1 5.200-5.200h1.600v-2.400a2.400 2.400 0 0 1 2.400-2.400ZM17.600 28v17.200c0 .660.540 1.200 1.200 1.200h26.400c.660 0 1.200-.540 1.200-1.200V28H17.600Zm5.200 5.200h6v6h-6v-6Z"
      />
    </svg>
  );
};

export default CalendarIcon;
