interface Experience {
	company: string;
	position: string;
	description: string;
	location: string;
	softwareTools: string[];
	period: {
		start: string;
		end: string;
	};
	achievements: string[];
	site?: string;
	iconPath?: string;
}

export type { Experience };
