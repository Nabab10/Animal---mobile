import { Box, Text, VStack } from '@gluestack-ui/themed';
import { useMemo } from 'react';
import Svg, { G, Path } from 'react-native-svg';

interface PieChartData {
  label: string;
  value: number;
  color: string;
}

interface PieChartProps {
  data: PieChartData[];
  size?: number;
}

export default function PieChart({ data, size = 200 }: PieChartProps) {
  const total = useMemo(
    () => data.reduce((sum, item) => sum + item.value, 0),
    [data]
  );

  const center = size / 2;
  const radius = (size - 40) / 2;

  let currentAngle = -Math.PI / 2; // Commencer en haut

  const segments = useMemo(() => {
    const segmentsArray: Array<{
      pathData: string;
      color: string;
      label: string;
      value: number;
      percentage: number;
    }> = [];

    data.forEach((item) => {
      if (item.value === 0) return;

      const percentage = item.value / total;
      const angle = percentage * 2 * Math.PI;
      const endAngle = currentAngle + angle;

      // Coordonnées du début et de la fin de l'arc
      const startX = center + radius * Math.cos(currentAngle);
      const startY = center + radius * Math.sin(currentAngle);
      const endX = center + radius * Math.cos(endAngle);
      const endY = center + radius * Math.sin(endAngle);

      // Grand arc si l'angle est supérieur à 180 degrés
      const largeArcFlag = angle > Math.PI ? 1 : 0;

      // Créer le path pour l'arc (tranche de tarte)
      const pathData = `M ${center} ${center} L ${startX} ${startY} A ${radius} ${radius} 0 ${largeArcFlag} 1 ${endX} ${endY} Z`;

      segmentsArray.push({
        pathData,
        color: item.color,
        label: item.label,
        value: item.value,
        percentage,
      });

      currentAngle = endAngle;
    });

    return segmentsArray;
  }, [data, total, center, radius]);

  if (total === 0) {
    return (
      <Box
        width={size}
        height={size}
        alignItems="center"
        justifyContent="center"
      >
        <Text size="sm" color="$text600">
          Aucune donnée
        </Text>
      </Box>
    );
  }

  return (
    <Box alignItems="center" justifyContent="center">
      {/* Graphique circulaire avec overlay pour le total */}
      <Box position="relative" alignItems="center" justifyContent="center">
        <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
          <G>
            {segments.map((segment, index) => (
              <Path
                key={index}
                d={segment.pathData}
                fill={segment.color}
                stroke="#fff"
                strokeWidth={3}
              />
            ))}
          </G>
        </Svg>
        {/* Cercle blanc au centre pour afficher le total */}
        <Box
          position="absolute"
          width={size * 0.5}
          height={size * 0.5}
          borderRadius="$full"
          bg="$white"
          alignItems="center"
          justifyContent="center"
          borderWidth={3}
          borderColor="$coolGray200"
        >
          <Text size="2xl" fontWeight="$bold" color="$text900">
            {total}
          </Text>
          <Text size="xs" color="$text600">
            Total
          </Text>
        </Box>
      </Box>

      {/* Légende */}
      <VStack space="xs" mt="lg" width="100%">
        {data
          .filter((item) => item.value > 0)
          .map((item, index) => (
            <Box
              key={index}
              flexDirection="row"
              alignItems="center"
              justifyContent="space-between"
              py="xs"
            >
              <Box flexDirection="row" alignItems="center" space="sm">
                <Box
                  width={16}
                  height={16}
                  borderRadius="$full"
                  bg={item.color}
                />
                <Text size="sm" color="$text900">
                  {item.label}
                </Text>
              </Box>
              <Text size="sm" fontWeight="$semibold" color="$text900">
                {item.value} ({((item.value / total) * 100).toFixed(0)}%)
              </Text>
            </Box>
          ))}
      </VStack>
    </Box>
  );
}

