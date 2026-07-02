import { Suspense } from 'react';

// project imports
//import Loader from './Loader';
import LoaderBackdrop from './LoaderBackdrop';

export default function Loadable(Component) {
  const WrappedComponent = (props) => (
    <Suspense fallback={<LoaderBackdrop open={true} />}>
      <Component {...props} />
    </Suspense>
  );

  return WrappedComponent;
}
