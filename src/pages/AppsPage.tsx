import { Launchpad } from '../components/Launchpad';
import { SubPage } from '../components/PageHeader';

/** /apps/ — the bookmarkable launchpad. */
export function AppsPage() {
  return (
    <SubPage>
      <Launchpad variant="page" />
    </SubPage>
  );
}
