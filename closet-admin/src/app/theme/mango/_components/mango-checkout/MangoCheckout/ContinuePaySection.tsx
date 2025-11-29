import { useAppSelector } from "@/hooks";
import { Button, Link, Text } from "@chakra-ui/react";
import React from "react";

const ContinuePaySection = ({ nextStep }: any) => {
  const { display } = useAppSelector((state) => state.builder);
  return (
    <>
      <Button
        onClick={nextStep}
        bg="black"
        color="white"
        // w='full'
        w={{ base: "99%", md: display === "sm" ? "99%" : "380px" }}
        mt={8}
        borderRadius="none"
      >
        Continue to payment
      </Button>
      <Text fontSize={"12px"} mt="12px">
        By continuing, you confirm you have read the{" "}
        <Link href="/pricacy-policy" _hover={{ textDecoration: "none" }}>
          <Text
            as="span"
            fontWeight={"500"}
            borderBottom={"1px solid black"}
            pb="1px"
            // textDecoration={'underline'}
          >
            Privacy Policy
          </Text>
        </Link>
      </Text>
    </>
  );
};

export default ContinuePaySection;
