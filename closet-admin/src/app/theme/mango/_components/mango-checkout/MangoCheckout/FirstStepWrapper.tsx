import { useAppSelector } from "@/hooks";
import { Grid } from "@chakra-ui/react";
import React from "react";

const FirstStepWrapper = ({ children }: any) => {
  const { display } = useAppSelector((state) => state.builder);
  return (
    <Grid
      gridTemplateColumns={{
        base: "1fr",
        md: display === "sm" ? "1fr" : "1fr 0.4fr",
      }}
      maxW={{ base: "100%", md: display === "sm" ? "100%" : "1100px" }}
      w="full"
      gap={{ base: 8, md: display === "sm" ? 8 : 4 }}
      // bg="seagreen"
    >
      {children}
    </Grid>
  );
};

export default FirstStepWrapper;
