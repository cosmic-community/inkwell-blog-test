export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, unknown>;
  type?: string;
  created_at?: string;
  modified_at?: string;
  status?: string;
}

export interface CategoryObject extends CosmicObject {
  metadata: {
    name: string;
    description?: string;
  };
}

export interface AuthorObject extends CosmicObject {
  metadata: {
    name: string;
    bio?: string;
    photo?: {
      url: string;
      imgix_url: string;
    };
    social_link?: string;
  };
}

export interface PostObject extends CosmicObject {
  metadata: {
    content: string;
    featured_image?: {
      url: string;
      imgix_url: string;
    };
    author?: AuthorObject;
    category?: CategoryObject;
  };
}