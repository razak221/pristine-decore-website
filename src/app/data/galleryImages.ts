// Dynamically imports ALL real project photos from the imag folder
// Vite bundles and hashes these automatically at build time
const imagModules = import.meta.glob('../../assets/imag/*.jpeg', { eager: true });
export const galleryImages: string[] = Object.values(imagModules).map((mod: any) => mod.default);
