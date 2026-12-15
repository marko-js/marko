// template.marko
function $saveFn2() {
	return new Promise((resolve) => {
		(globalThis.settles ||= []).push(resolve);
	});
}
_resume("a0", $saveFn2);
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $saveFn = $saveFn2;
	let [save, pending] = _action($scope0_id, "a1");
	_html(`<p>${_text_mark($scope0_id, "a", pending ? "pending" : "idle")}</p><input>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a2");
	_scope($scope0_id, {
		c: $saveFn,
		e: save
	});
}, 1);
