// template.marko
function $goFn2() {
	return new Promise(() => {});
}
_resume("a0", $goFn2);
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $goFn = $goFn2;
	let [go, pending] = _action($scope0_id, "a1");
	_html(`<a href=/next>${_text_mark($scope0_id, "b", pending ? "going" : "idle")}</a>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "a2");
	_script($scope0_id, "a3");
	_scope($scope0_id, {
		e: input.auto,
		f: $goFn,
		h: go
	});
}, 1);
