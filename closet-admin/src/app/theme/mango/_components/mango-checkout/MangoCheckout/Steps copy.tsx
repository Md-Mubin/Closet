import { Box, Flex, Text } from "@chakra-ui/react";
import React from "react";

const Steps = ({
  currentStep,
  setCurrentStep,
  steps,
}: {
  currentStep: any;
  setCurrentStep: any;
  steps: any;
}) => {
  return (
    <>
      <Flex
        justifyContent="space-between"
        mb={10}
        align="center"
        pos="relative"
        w={{ base: "full", sm: "full" }}
        mt="40px"
        // bg='red.100'
        // maxW='1100px'
        // width={{ base: '350px', md: '690px', lg: 'full' }}
      >
        {steps.map((step: any, index: number) => (
          <Flex
            key={index}
            direction="column"
            align="center"
            w="full"
            position="relative"
            zIndex={10}
            // bg='seagreen'
          >
            {index < steps.length - 1 && (
              <Box
                position="absolute"
                top="15px"
                left="96%"
                w="100%"
                h="1px"
                // border='1px solid red'
                bg={index < currentStep ? "black" : "gray.100"}
                zIndex={-1}
                transform="translateX(-50%)"
              />
            )}
            <Flex
              w={"30px"}
              h={"30px"}
              fontSize={"12px"}
              borderRadius="50%"
              justifyContent={"center"}
              alignItems={"center"}
              lineHeight="40px"
              border="1px solid"
              borderColor={"gray.400"}
              bg={index === currentStep ? "black" : "white"}
              color={index === currentStep ? "white" : "black"}
            >
              {index + 1}
            </Flex>
            <Text
              fontSize={"12px"}
              mt={2}
              fontWeight={index === currentStep ? "bold" : "normal"}
            >
              {step}
            </Text>
          </Flex>
        ))}
      </Flex>
    </>
  );
};

export default Steps;
