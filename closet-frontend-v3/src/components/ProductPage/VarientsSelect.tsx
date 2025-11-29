"use client";
import { Box, Flex, HStack, Text } from "@chakra-ui/react";
import React, { useEffect, useState } from "react";

type Props = {
  variants: any[]; // your full variants array
  setSelectedVariation: any;
};

const VarientsSelect = ({ variants, setSelectedVariation }: Props) => {
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);

  // get unique sizes from variants
  const sizes = Array.from(
    new Set(
      variants
        .map((v) =>
          v.attributes.find((a: any) => a.label.toLowerCase() === "sizes")?.value
        )
        .filter(Boolean)
    )
  );

  // get colors for the currently selected size
  const colorsForSize = variants
    .filter((v) =>
      v.attributes.some(
        (a: any) => a.label.toLowerCase() === "sizes" && a.value === selectedSize
      )
    )
    .map(
      (v) => v.attributes.find((a: any) => a.label.toLowerCase() === "color")?.value
    )
    .filter(Boolean);

  // default first size + color
  useEffect(() => {
    if (sizes.length && !selectedSize) {
      setSelectedSize(sizes[0]!);
    }
  }, [sizes, selectedSize]);

  useEffect(() => {
    if (colorsForSize.length && !selectedColor) {
      setSelectedColor(colorsForSize[0]!);
    }
  }, [colorsForSize, selectedColor]);

  // notify parent
  useEffect(() => {
    if (selectedSize && selectedColor) {
      setSelectedVariation({ size: selectedSize, color: selectedColor });
    }
  }, [selectedSize, selectedColor, setSelectedVariation]);

  return (
    <Flex
      justify={"space-between"}
      align={"center"}
      w={"500px"}
      mt={{base : 4 , md: 0}}
    >
      {/* Size Select */}
      <Box
        w={"300px"}
      >
        <Text
          fontSize="sm"
          fontWeight="500"
          mb={2}
          textTransform="uppercase"
          letterSpacing="0.5px"
        >
          Size
        </Text>
        <HStack w={"fit-content"} >
          {sizes.map((size: any) => {
            const isSelected = selectedSize === size;
            return (
              <Box
                key={size}
                onClick={() => {
                  setSelectedSize(size);
                  setSelectedColor(null); // reset color when size changes
                }}
                flex={1}
                textAlign="center"
                py={2}
                px={4}
                border="1px solid"
                bg={isSelected ? "black" : "white"}
                color={isSelected ? "white" : "black"}
                borderRadius="md"
                cursor="pointer"
                fontSize="sm"
                fontWeight="500"
                transition="all 0.2s"
              >
                <Text as="span" fontSize="sm">
                  {size.toUpperCase()}
                </Text>
              </Box>
            );
          })}
        </HStack>
      </Box>

      {/* Color Select */}
      <Box
      >
        {selectedSize && (
          <>
            <Text
              fontSize="sm"
              fontWeight="500"
              mb={2}
              textTransform="uppercase"
              letterSpacing="0.5px"
            >
              Color
            </Text>
            <HStack w={"fit-content"}>
              {colorsForSize.map((color: any) => {
                const isSelected = selectedColor === color;
                return (
                  <Box
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    flex={1}
                    textAlign="center"
                    py={2}
                    px={4}
                    border="1px solid"
                    bg={isSelected ? "black" : "white"}
                    color={isSelected ? "white" : "black"}
                    borderRadius="md"
                    cursor="pointer"
                    fontSize="sm"
                    fontWeight="500"
                    transition="all 0.2s"
                  >
                    <Text as="span" fontSize="sm">
                      {color.toUpperCase()}
                    </Text>
                  </Box>
                );
              })}
            </HStack>
          </>
        )}
      </Box>
    </Flex>
  );
};

export default VarientsSelect;
