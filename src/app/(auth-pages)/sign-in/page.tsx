'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { signInAction } from '@/app/actions';
import Image from 'next/image';

export default function Login() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      {/* <LoginPage /> */}
    </Suspense>
  );
}


