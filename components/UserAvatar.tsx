import { useAuth } from '@/contexts/AuthContext';
import { Avatar, AvatarBadge, AvatarFallbackText, AvatarImage, Pressable } from '@gluestack-ui/themed';
import { useRouter } from 'expo-router';

interface UserAvatarProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  showBadge?: boolean;
}

export function UserAvatar({ size = 'md', showBadge = true }: UserAvatarProps) {
  const { user } = useAuth();
  const router = useRouter();

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <Pressable onPress={() => router.push('/profile')}>
      <Avatar size={size} bg="$primary500">
        {user?.avatar ? (
          <AvatarImage source={{ uri: user.avatar }} alt={user.name} />
        ) : (
          <AvatarFallbackText>{getInitials(user?.name || 'U')}</AvatarFallbackText>
        )}
        {showBadge && (
          <AvatarBadge
            bg="$success500"
            borderColor="$white"
            borderWidth={2}
            w={size === 'md' ? 16 : 20}
            h={size === 'md' ? 16 : 20}
            borderRadius="$full"
          />
        )}
      </Avatar>
    </Pressable>
  );
}


