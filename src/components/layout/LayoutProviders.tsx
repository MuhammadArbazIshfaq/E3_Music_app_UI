// src/components/layout/LayoutProviders.tsx
'use client';

import React from 'react';

interface LayoutProvidersProps {
  children: React.ReactNode;
}


export const LayoutProviders: React.FC<LayoutProvidersProps> = ({
  children,
}) => {
  // Example of how to add providers in the future:
  // 
  // return (
  //   <AuthProvider>
  //     <ThemeProvider attribute="class" defaultTheme="dark">
  //       <ReduxProvider store={store}>
  //         <QueryClientProvider client={queryClient}>
  //           <SocketProvider>
  //             {children}
  //           </SocketProvider>
  //         </QueryClientProvider>
  //       </ReduxProvider>
  //     </ThemeProvider>
  //   </AuthProvider>
  // );
  
  return <>{children}</>;
};
