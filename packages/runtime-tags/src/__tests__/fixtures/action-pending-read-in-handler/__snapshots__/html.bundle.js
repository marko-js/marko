// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let calls = 0;
	const $goFn = _resume_scoped(function() {
		calls++;
		return new Promise(() => {});
	}, "a0", $scope0_id);
	let [go, pending] = _action($scope0_id, "a1");
	_html(`<a href=/next>${_text_mark($scope0_id, "b", calls)}</a>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "a2");
	_scope($scope0_id, {
		c: calls,
		d: $goFn,
		f: go,
		g: pending
	});
}, 1);
