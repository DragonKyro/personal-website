import { Gallery } from '../components/Gallery';
import { SubPage } from '../components/PageHeader';

/** /photos/ — food and travel pictures. */
export function PhotosPage() {
  return (
    <SubPage>
      <Gallery />
    </SubPage>
  );
}
