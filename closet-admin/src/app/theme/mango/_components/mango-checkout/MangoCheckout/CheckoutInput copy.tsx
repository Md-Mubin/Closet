import { Input, Text } from "@chakra-ui/react";
import React from "react";

type CheckoutInputProps = {
  name: string;
  placeholder: string;
  onChange: any;
  error?: string; // Optional error message prop
  isInvalid?: boolean; // Optional invalid state prop
};

const CheckoutInput = ({
  name,
  placeholder,
  onChange,
  error,
  isInvalid,
}: CheckoutInputProps) => {
  return (
    <>
      <Input
        borderRadius="0"
        py="22px"
        placeholder={placeholder}
        name={name}
        _placeholder={{ fontSize: "14px" }}
        _focus={{
          borderColor: "black",
          boxShadow: "none", // ✅ This will ensure no extra shadow on focus
        }}
        // borderColor={BORDER_COLOR}
        borderWidth="1px" // ✅ Always set the border to 1px
        borderColor={isInvalid ? "red.400" : "#ccc"}
        _invalid={{
          borderColor: "red.400",
          boxShadow: "none", // ✅ This will remove the red bold effect in error state
        }}
        onChange={onChange}
      />
      {isInvalid && error && (
        <Text fontSize="12px" color="red.400" mt="4px">
          {error}
        </Text>
      )}
    </>
  );
};

export default CheckoutInput;

// import { Input } from '@chakra-ui/react';
// import React from 'react';

// const CheckoutInput = ({
// 	name,
// 	placeholder,
// 	onChange,
// }: {
// 	name: string;
// 	placeholder: string;
// 	onChange: any;
// }) => {
// 	return (
// 		<Input
// 			borderRadius={'0'}
// 			py='22px'
// 			placeholder={placeholder}
// 			name={name}
// 			_placeholder={{
// 				fontSize: '14px',
// 			}}
// 			_focus={{
// 				borderColor: 'black',
// 				boxShadow: 'none',
// 			}}
// 			onChange={onChange}
// 		/>
// 	);
// };

// export default CheckoutInput;
