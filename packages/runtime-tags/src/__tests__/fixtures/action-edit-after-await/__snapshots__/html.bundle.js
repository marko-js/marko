// template.marko
function $refreshFn2() {
	return new Promise((resolve) => {
		globalThis.refreshed = resolve;
	});
}
_resume("a1", $refreshFn2);
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let title = "original";
	const $saveFn = _resume_scoped(async () => {
		title = "saving";
		await new Promise((resolve) => {
			globalThis.saved = resolve;
		});
		title = "edited";
	}, "a0", $scope0_id);
	let [save] = _action($scope0_id, "a2");
	const $refreshFn = $refreshFn2;
	let [refresh] = _action($scope0_id, "a3");
	_html(`<button class=save>Save</button>${_el_mark($scope0_id, "a")}<button class=refresh>Refresh</button>${_el_mark($scope0_id, "b")}<p>${_text_mark($scope0_id, "c", title)}</p>`);
	_script($scope0_id, "a4");
	_script($scope0_id, "a5");
	_scope($scope0_id, {
		d: title,
		f: $saveFn,
		h: save,
		i: $refreshFn,
		k: refresh
	});
}, 1);
