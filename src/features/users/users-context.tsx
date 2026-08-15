"use client";

import * as React from "react";
import type {
	AccessLevel,
	AccessModule,
	DepartmentRecord,
	PermissionKey,
	SystemRole,
	User,
	UserRoleId,
} from "@/types/crm";
import {
	initialAccessModules,
	initialDepartments,
	initialSystemRoles,
	initialUsers,
} from "@/data/users-data";

type UsersContextValue = {
	users: User[];
	roles: SystemRole[];
	departments: DepartmentRecord[];
	accessModules: AccessModule[];
	createUser: (user: User) => void;
	updateUser: (user: User) => void;
	deleteUser: (userId: string) => void;
	updateRolePermission: (
		roleId: UserRoleId,
		permission: PermissionKey,
		enabled: boolean
	) => void;
	createDepartment: (department: DepartmentRecord) => void;
	updateDepartment: (department: DepartmentRecord) => void;
	deleteDepartment: (departmentId: string) => void;
	updateModuleAccess: (
		moduleId: string,
		roleId: UserRoleId,
		level: AccessLevel
	) => void;
};

const UsersContext = React.createContext<UsersContextValue | null>(null);

function syncDepartmentCounts(users: User[], departments: DepartmentRecord[]) {
	return departments.map((department) => ({
		...department,
		memberCount: users.filter((user) => user.department === department.name)
			.length,
	}));
}

function syncRoleCounts(users: User[], roles: SystemRole[]) {
	return roles.map((role) => ({
		...role,
		userCount: users.filter((user) => user.role === role.id).length,
	}));
}

export function UsersProvider({ children }: { children: React.ReactNode }) {
	const [users, setUsers] = React.useState<User[]>(initialUsers);
	const [roles, setRoles] = React.useState<SystemRole[]>(initialSystemRoles);
	const [departments, setDepartments] =
		React.useState<DepartmentRecord[]>(initialDepartments);
	const [accessModules, setAccessModules] =
		React.useState<AccessModule[]>(initialAccessModules);

	const departmentsWithCounts = React.useMemo(
		() => syncDepartmentCounts(users, departments),
		[users, departments]
	);

	const rolesWithCounts = React.useMemo(
		() => syncRoleCounts(users, roles),
		[users, roles]
	);

	const createUser = React.useCallback((user: User) => {
		setUsers((prev) => [user, ...prev]);
	}, []);

	const updateUser = React.useCallback((user: User) => {
		setUsers((prev) =>
			prev.map((item) => (item.id === user.id ? user : item))
		);
	}, []);

	const deleteUser = React.useCallback((userId: string) => {
		setUsers((prev) =>
			prev
				.filter((item) => item.id !== userId)
				.map((item) =>
					item.managerId === userId ? { ...item, managerId: undefined } : item
				)
		);
	}, []);

	const updateRolePermission = React.useCallback(
		(roleId: UserRoleId, permission: PermissionKey, enabled: boolean) => {
			setRoles((prev) =>
				prev.map((role) =>
					role.id === roleId
						? {
								...role,
								permissions: { ...role.permissions, [permission]: enabled },
							}
						: role
				)
			);
		},
		[]
	);

	const createDepartment = React.useCallback((department: DepartmentRecord) => {
		setDepartments((prev) => [...prev, department]);
	}, []);

	const updateDepartment = React.useCallback((department: DepartmentRecord) => {
		setDepartments((prev) => {
			const existing = prev.find((item) => item.id === department.id);
			if (existing && existing.name !== department.name) {
				setUsers((userPrev) =>
					userPrev.map((user) =>
						user.department === existing.name
							? { ...user, department: department.name }
							: user
					)
				);
			}
			return prev.map((item) =>
				item.id === department.id ? department : item
			);
		});
	}, []);

	const deleteDepartment = React.useCallback((departmentId: string) => {
		const department = departments.find((item) => item.id === departmentId);
		if (!department) return;
		setDepartments((prev) => prev.filter((item) => item.id !== departmentId));
		setUsers((prev) =>
			prev.map((user) =>
				user.department === department.name
					? { ...user, department: "Unassigned" }
					: user
			)
		);
	}, [departments]);

	const updateModuleAccess = React.useCallback(
		(moduleId: string, roleId: UserRoleId, level: AccessLevel) => {
			setAccessModules((prev) =>
				prev.map((module) =>
					module.id === moduleId
						? {
								...module,
								access: { ...module.access, [roleId]: level },
							}
						: module
				)
			);
		},
		[]
	);

	const value = React.useMemo(
		() => ({
			users,
			roles: rolesWithCounts,
			departments: departmentsWithCounts,
			accessModules,
			createUser,
			updateUser,
			deleteUser,
			updateRolePermission,
			createDepartment,
			updateDepartment,
			deleteDepartment,
			updateModuleAccess,
		}),
		[
			users,
			rolesWithCounts,
			departmentsWithCounts,
			accessModules,
			createUser,
			updateUser,
			deleteUser,
			updateRolePermission,
			createDepartment,
			updateDepartment,
			deleteDepartment,
			updateModuleAccess,
		]
	);

	return (
		<UsersContext.Provider value={value}>{children}</UsersContext.Provider>
	);
}

export function useUsers() {
	const context = React.useContext(UsersContext);
	if (!context) {
		throw new Error("useUsers must be used within UsersProvider");
	}
	return context;
}
