// template.marko
function $saveFn2() {
	return new Promise((resolve) => {
		(globalThis.settles ||= []).push(resolve);
	});
}
_resume("__tests__/template.marko_0/saveFn2", $saveFn2);
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $saveFn = $saveFn2;
	let [save, pending] = _action($scope0_id, "__tests__/template.marko_0_$pattern#3/action");
	_html(`<p>${_text_mark($scope0_id, "#text/0", pending ? "pending" : "idle")}</p><input>${_el_mark($scope0_id, "#input/1")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, {
		$saveFn,
		save
	}, "__tests__/template.marko", 0, {
		$saveFn: 0,
		save: "1:10"
	});
}, 1);
