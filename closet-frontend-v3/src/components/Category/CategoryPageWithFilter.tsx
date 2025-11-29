'use client';
import React, { useEffect, useMemo, useState } from 'react';
import PageLayout from '../Layout/PageLayout';
import { Box, Text, HStack, Flex, Grid } from '@chakra-ui/react';
import { ChevronDown } from 'lucide-react';
import CategoryCard from './CategoryCard';
import { categoriesPageStyles } from './categoriesPageStyles';
import { useGetAllQuery } from '@/store/services/commonApi';
import Link from 'next/link';

type Category = {
  _id: string;
  name?: string;
  sizes?: string[];
  colors?: string[];
  price?: number;
  products?: Array<{
    price?: number;
    sizes?: string[];
    colors?: string[];
  }>;
};

const CategoryPageWithFilter = ({ contents }: any) => {
  const { data: allCategory, isLoading } = useGetAllQuery({
    path: '/user-api/categories',
    limit: 999,
    filters: { isActive: true },
  });

  const [selectedColor, setSelectedColor] = useState<string>('All Colors');
  const [selectedSize, setSelectedSize] = useState<string>('All Sizes');
  const [priceSort, setPriceSort] = useState<'None' | 'LowToHigh' | 'HighToLow'>('None');

  const colorOptions = useMemo(() => {
    const set = new Set<string>();
    allCategory?.doc?.forEach((cat: Category) => {
      (cat?.colors ?? []).forEach(c => set.add(c));
      (cat?.products ?? []).forEach(p => (p?.colors ?? []).forEach(c => set.add(c)));
    });
    return ['All Colors', ...Array.from(set)];
  }, [allCategory?.doc]);

  const sizeOptions = useMemo(() => {
    const set = new Set<string>();
    allCategory?.doc?.forEach((cat: Category) => {
      (cat?.sizes ?? []).forEach(s => set.add(s));
      (cat?.products ?? []).forEach(p => (p?.sizes ?? []).forEach(s => set.add(s)));
    });
    return ['All Sizes', ...Array.from(set)];
  }, [allCategory?.doc]);

  const filteredCategories = useMemo(() => {
    let base = allCategory?.doc ?? [];

    base = base.filter((cat: Category) => {
      const matchSize =
        selectedSize === 'All Sizes' ||
        cat?.sizes?.includes(selectedSize) ||
        cat?.products?.some(p => p?.sizes?.includes(selectedSize));
      const matchColor =
        selectedColor === 'All Colors' ||
        cat?.colors?.includes(selectedColor) ||
        cat?.products?.some(p => p?.colors?.includes(selectedColor));
      return matchSize && matchColor;
    });

    if (priceSort !== 'None') {
      base = [...base].sort((a, b) => {
        const getMin = (cat: Category) =>
          Math.min(
            ...(cat?.products?.map(p => p?.price ?? Infinity) ?? [cat?.price ?? Infinity])
          );
        return priceSort === 'LowToHigh' ? getMin(a) - getMin(b) : getMin(b) - getMin(a);
      });
    }

    return base;
  }, [allCategory?.doc, selectedSize, selectedColor, priceSort]);

  return (
    <PageLayout contents={contents}>
      {/* Premium full-page loading overlay */}
      {isLoading && (
        <Box
          w="100vw"
          h="100vh"
          display="flex"
          alignItems="center"
          justifyContent="center"
          bg="white"
          zIndex={9999}
          position="fixed"
          inset={0}
          top={0}
          left={0}
          right={0}
          bottom={0}>
          <Box
            display="flex"
            alignItems="center"
            justifyContent="center"
            flexDirection="column"
            px={{ base: 4, md: 0 }}>
            <Box
              w={{ base: '200px', md: '250px', lg: '300px' }}
              h={{ base: '200px', md: '250px', lg: '300px' }}
              display="flex"
              alignItems="center"
              justifyContent="center">
              <img
                src="/newLoadingWithoutBg.gif"
                alt="Loading categories"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain',
                }}
              />
            </Box>
          </Box>
        </Box>
      )}
      <Box {...categoriesPageStyles.pageContainer}>
        <Box {...categoriesPageStyles.contentContainer}>
          {/* Breadcrumb */}
          <Box {...categoriesPageStyles.breadcrumbContainer}>
            <HStack gap={2}>
              <Link href='/'>
                <Text {...categoriesPageStyles.breadcrumbText}>Home</Text>
              </Link>
              <Text color='gray.400'>/</Text>
              <Text {...categoriesPageStyles.breadcrumbCurrent}>Categories</Text>
            </HStack>
          </Box>

          {/* Header */}
          <Box {...categoriesPageStyles.headerContainer}>
            <Text {...categoriesPageStyles.pageTitle}>All Categories</Text>
            <Text {...categoriesPageStyles.pageSubtitle}>
              {`Explore our complete collection...`}
            </Text>
          </Box>

          {/* Filters Bar */}
          <Flex {...categoriesPageStyles.controlsContainer}>
            <Text {...categoriesPageStyles.resultsInfo}>
              Showing <Text as='span' {...categoriesPageStyles.resultCount}>{filteredCategories.length}</Text> categories
            </Text>

            <Flex gap={4} alignItems='center'>
              {/* Color Filter */}
              <Box>
                <select
                  value={selectedColor}
                  onChange={e => setSelectedColor(e.target.value)}
                  style={selectStyle}
                >
                  {colorOptions.map(color => (
                    <option key={color} value={color}>{color}</option>
                  ))}
                </select>
                <ChevronDown size={16} color='gray.600' />
              </Box>

              {/* Size Filter */}
              <Box>
                <select
                  value={selectedSize}
                  onChange={e => setSelectedSize(e.target.value)}
                  style={selectStyle}
                >
                  {sizeOptions.map(size => (
                    <option key={size} value={size}>{size}</option>
                  ))}
                </select>
                <ChevronDown size={16} color='gray.600' />
              </Box>

              {/* Price Sort */}
              <Box>
                <select
                  value={priceSort}
                  onChange={e => setPriceSort(e.target.value as any)}
                  style={selectStyle}
                >
                  <option value='None'>Price</option>
                  <option value='LowToHigh'>Low → High</option>
                  <option value='HighToLow'>High → Low</option>
                </select>
                <ChevronDown size={16} color='gray.600' />
              </Box>
            </Flex>
          </Flex>

          {/* Grid */}
          <Grid {...categoriesPageStyles.categoriesGrid}>
            {filteredCategories.map((category: any) => (
              <CategoryCard key={category?._id} category={category} />
            ))}
          </Grid>

          {/* Empty State - only show when not loading */}
          {!isLoading && filteredCategories.length === 0 && (
            <Box {...categoriesPageStyles.emptyState}>
              <Text>No categories found</Text>
            </Box>
          )}
        </Box>
      </Box>
    </PageLayout>
  );
};

const selectStyle = {
  background: 'transparent',
  border: '1px solid #ccc',
  padding: '6px 8px',
  fontSize: '14px',
  fontWeight: '500',
  color: 'black',
  cursor: 'pointer',
  minWidth: '140px',
};

export default CategoryPageWithFilter;
