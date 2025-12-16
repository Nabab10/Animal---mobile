import { MaterialIcons } from '@expo/vector-icons';
import { Box, HStack } from '@gluestack-ui/themed';
import { useEffect, useRef, useState } from 'react';
import { Dimensions, Image, ScrollView, StyleSheet } from 'react-native';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CAROUSEL_HEIGHT = 200;

interface ImageCarouselProps {
  images: any[];
  autoPlayInterval?: number;
}

export default function ImageCarousel({
  images,
  autoPlayInterval = 4000,
}: ImageCarouselProps) {
  const scrollViewRef = useRef<ScrollView>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Dupliquer les images pour créer un effet infini
  const duplicatedImages = [...images, ...images, ...images];

  useEffect(() => {
    // Démarrer au milieu pour permettre le défilement infini
    if (scrollViewRef.current && images.length > 0) {
      setTimeout(() => {
        scrollViewRef.current?.scrollTo({
          x: images.length * SCREEN_WIDTH,
          animated: false,
        });
        setCurrentIndex(images.length);
      }, 100);
    }

    // Auto-play
    const startAutoPlay = () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }

      intervalRef.current = setInterval(() => {
        setCurrentIndex((prevIndex) => {
          const nextIndex = prevIndex + 1;
          const targetIndex =
            nextIndex >= duplicatedImages.length ? images.length : nextIndex;

          scrollViewRef.current?.scrollTo({
            x: targetIndex * SCREEN_WIDTH,
            animated: true,
          });

          // Réinitialiser à la position du milieu si on arrive à la fin
          if (nextIndex >= images.length * 2) {
            setTimeout(() => {
              scrollViewRef.current?.scrollTo({
                x: images.length * SCREEN_WIDTH,
                animated: false,
              });
            }, 300);
            return images.length;
          }

          return targetIndex;
        });
      }, autoPlayInterval);
    };

    startAutoPlay();

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [images.length, autoPlayInterval]);

  const handleScroll = (event: any) => {
    const scrollPosition = event.nativeEvent.contentOffset.x;
    const index = Math.round(scrollPosition / SCREEN_WIDTH);
    setCurrentIndex(index);

    // Réinitialiser la position pour créer un effet infini
    if (index >= images.length * 2) {
      setTimeout(() => {
        scrollViewRef.current?.scrollTo({
          x: images.length * SCREEN_WIDTH,
          animated: false,
        });
        setCurrentIndex(images.length);
      }, 300);
    } else if (index < images.length) {
      setTimeout(() => {
        scrollViewRef.current?.scrollTo({
          x: (images.length + index) * SCREEN_WIDTH,
          animated: false,
        });
        setCurrentIndex(images.length + index);
      }, 300);
    }
  };

  // Calculer l'index réel pour les indicateurs
  const realIndex = currentIndex % images.length;

  return (
    <Box position="relative">
      <ScrollView
        ref={scrollViewRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        style={styles.scrollView}
      >
        {duplicatedImages.map((image, index) => (
          <Box key={index} position="relative" width={SCREEN_WIDTH}>
            <Image
              source={image}
              style={styles.image}
              resizeMode="cover"
            />
            {/* Overlay sombre */}
            <Box
              position="absolute"
              top={0}
              left={0}
              right={0}
              bottom={0}
              bg="$black"
              opacity={0.3}
            />
          </Box>
        ))}
      </ScrollView>

      {/* Indicateurs de pagination */}
      {images.length > 1 && (
        <Box
          position="absolute"
          bottom="$4"
          left={0}
          right={0}
          alignItems="center"
        >
          <HStack space="$2">
            {images.map((_, index) => (
              <Box
                key={index}
                w={index === realIndex ? 24 : 8}
                h={8}
                bg={index === realIndex ? '$white' : '$white'}
                opacity={index === realIndex ? 1 : 0.5}
                borderRadius="$full"
              />
            ))}
          </HStack>
        </Box>
      )}
    </Box>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    width: SCREEN_WIDTH,
    height: CAROUSEL_HEIGHT,
  },
  image: {
    width: SCREEN_WIDTH,
    height: CAROUSEL_HEIGHT,
  },
});

