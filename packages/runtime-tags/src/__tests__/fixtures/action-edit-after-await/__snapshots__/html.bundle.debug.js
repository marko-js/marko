// template.marko
function $refreshFn2() {
	return new Promise((resolve) => {
		globalThis.refreshed = resolve;
	});
}
_resume("__tests__/template.marko_0/refreshFn2", $refreshFn2);
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let title = "original";
	const $saveFn = _resume_scoped(async () => {
		title = "saving";
		await new Promise((resolve) => {
			globalThis.saved = resolve;
		});
		title = "edited";
	}, "__tests__/template.marko_0/saveFn2", $scope0_id);
	let [save] = _action($scope0_id, "__tests__/template.marko_0_$pattern#6/action");
	const $refreshFn = $refreshFn2;
	let [refresh] = _action($scope0_id, "__tests__/template.marko_0_$pattern2#9/action");
	_html(`<button class=save>Save</button>${_el_mark($scope0_id, "#button/0")}<button class=refresh>Refresh</button>${_el_mark($scope0_id, "#button/1")}<p>${_text_mark($scope0_id, "#text/2", title)}</p>`);
	_script($scope0_id, "__tests__/template.marko_0_refresh#10");
	_script($scope0_id, "__tests__/template.marko_0_save#7");
	_scope($scope0_id, {
		title,
		$saveFn,
		save,
		$refreshFn,
		refresh
	}, "__tests__/template.marko", 0, {
		title: "1:8",
		$saveFn: 0,
		save: "2:10",
		$refreshFn: 0,
		refresh: "9:10"
	});
}, 1);
