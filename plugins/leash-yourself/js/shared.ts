export interface Settings {
	handlerUserId: string
	pullOnLeashSet: boolean
	onlyManualTrigger: boolean
	leashReleaseOnLeave: boolean
	autoPullBack: boolean
	waitForSpace: boolean
}

export const DefaultSettings: Settings = {
	handlerUserId: '',
	pullOnLeashSet: true,
	onlyManualTrigger: false,
	leashReleaseOnLeave: false,
	autoPullBack: false,
	waitForSpace: true,
}
