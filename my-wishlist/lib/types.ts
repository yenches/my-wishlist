export interface LinkItem {
  title: string;
  url: string;
}

export interface WishlistItem {
  id: number;
  title: string;
  price: number;
  image: string;
  links: LinkItem[];
  description?: string;
  owner?: string;
  isReserved?: boolean;
}
