export function JDMark(props: React.ComponentProps<"svg">) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 448 256"
      aria-hidden
      {...props}
    >
      <path
        fill="currentColor"
        d="M0 0h192v64H0V0ZM128 64h64v64h-64V64ZM128 128h64v64h-64v-64ZM0 192h192v64H0v-64ZM256 0h192v64H256V0ZM256 64h64v64h-64V64ZM384 64h64v64h-64V64ZM256 128h64v64h-64v-64ZM384 128h64v64h-64v-64ZM256 192h192v64H256v-64Z"
      />
    </svg>
  );
}

export function getMarkSVG() {
  return `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 224 128"><path fill="currentColor" d="M0 0h96v32H0V0ZM64 32h32v32H64V32ZM64 64h32v32H64V64ZM0 96h96v32H0V96ZM128 0h96v32h-96V0ZM128 32h32v32h-32V32ZM192 32h32v32h-32V32ZM128 64h32v32h-32V64ZM192 64h32v32h-32V64ZM128 96h96v32h-96V96Z"/></svg>`;
}
