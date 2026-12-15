// template.marko
_shells({
	a: "a !a4; D%c%l%;<a href=/next><!> <!></a><!><!>",
	a3: "a3;D ;<b> </b>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let page = 1;
	const $nextFn = _resume_scoped(function() {
		page++;
	}, "a0", $scope0_id);
	let [next, pending] = _action($scope0_id, "a1");
	_html(`<a href=/next>${_text_mark($scope0_id, "b", pending ? "loading" : "ready")} ${_text_mark($scope0_id, "c", page, 2)}</a>${_el_mark($scope0_id, "a")}`);
	_if(() => {
		if (globalThis.__PATCH_ACTION_REJECT__) {
			const $scope1_id = _scope_id();
			_html(`<b>${_text_mark($scope1_id, "a", input.title, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</b>`);
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "a2");
			_scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "d", 1, 0, 1, 0, 0, ["a3"], 0, 0);
	_script($scope0_id, "a4");
	_patch_let($scope0_id, "a5", page, 1, 0, 0);
	_scope($scope0_id, {
		h: page,
		j: $nextFn,
		l: next
	});
}, 1);
