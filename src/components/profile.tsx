"use server"
import React from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/dropdown-menu';
import { Avatar, AvatarImage } from '@/components/avatar';
import { LogOut, Settings, User } from 'lucide-react';
import Link from 'next/link';
// import { getLoggedInUsers, loggOut } from '@/utils/actions/userActions';
// import { isActionError } from '@/utils/actions/error';
// import ErrorDisplay from './ui/ErrorDIsplay';
import { redirect } from 'next/navigation';
import { getLoggedInUsers , loggOut} from '@/lib/actions/userActions';
import { isActionError } from '@/lib/actions/error';

const ProfileComponent = async () => {

  const user = await getLoggedInUsers();


  if (isActionError(user)||!user) {

    redirect("/");
    return

  };



  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="focus:outline-none">
        <div className="flex items-center gap-2 p-2 rounded-full hover:bg-gray-800 transition-colors">
          <Avatar className="h-8 w-8 border border-gray-400">
            <AvatarImage src={user?.avatar||""} alt={user?.username} />
          </Avatar>

        </div>
      </DropdownMenuTrigger>

      <DropdownMenuContent className="bg-gray-900 text-white border-none  w-56  p-3" align="end">
        <DropdownMenuLabel>My Account</DropdownMenuLabel>
        <DropdownMenuSeparator />

        <DropdownMenuItem className="cursor-pointer">
          <Link href={`/dashboard/profile`} className='flex w-full'>
            <User className="mr-2 h-4 w-4" />
            <span>Profile</span>
          </Link>
        </DropdownMenuItem>


        <DropdownMenuItem className="cursor-pointer">
          <Link href={`/dashboard/settings`} className='flex w-full'>
            <Settings className="mr-2 h-4 w-4" />
            <span>Settings</span>
          </Link>
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        <DropdownMenuItem onClick={loggOut} className="cursor-pointer text-red-600 focus:text-red-600">
          <LogOut className="mr-2 h-4 w-4" />
          <span>Log out</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default ProfileComponent;